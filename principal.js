document.addEventListener("DOMContentLoaded", async () => {
    // Carregar receitas do backend
    await carregarReceitas();
    
    // Configurar avaliações após carregar as receitas
    configurarAvaliacoes();
});

async function carregarReceitas() {
    try {
        const response = await fetch('/api/receitas');
        const receitas = await response.json();
        
        const receitasGrid = document.querySelector('.receitas-grid');
        receitasGrid.innerHTML = ''; // Limpar conteúdo existente
        
        receitas.forEach((receita, index) => {
            const receitaHTML = `
                <div class="receita-item" data-id="${receita.id}">
                    <div class="image-container">
                        <img src="${receita.imagem}" alt="${receita.titulo}" />
                    </div>
                    <div class="descricao">
                        ${receita.titulo}
                    </div>
                    <div class="avaliacao" data-card-id="${receita.id}">
                        <span class="estrela" data-estrela="1">&#9733;</span>
                        <span class="estrela" data-estrela="2">&#9733;</span>
                        <span class="estrela" data-estrela="3">&#9733;</span>
                        <span class="estrela" data-estrela="4">&#9733;</span>
                        <span class="estrela" data-estrela="5">&#9733;</span>
                    </div>
                    <button class="enviar-avaliacao" data-card-id="${receita.id}">Enviar Avaliação</button>
                </div>
            `;
            receitasGrid.innerHTML += receitaHTML;
        });
        
    } catch (error) {
        console.error('Erro ao carregar receitas:', error);
        // Manter o conteúdo estático se houver erro
    }
}

function configurarAvaliacoes() {
    const avaliacoes = document.querySelectorAll(".avaliacao");
  
    avaliacoes.forEach((avaliacaoDiv) => {
      const estrelas = avaliacaoDiv.querySelectorAll(".estrela");
      let selecionado = 0;
  
      estrelas.forEach((estrela) => {
        estrela.addEventListener("mouseover", () => {
          const val = Number(estrela.dataset.estrela);
          preencherEstrelas(estrelas, val);
        });
  
        estrela.addEventListener("mouseout", () => {
          preencherEstrelas(estrelas, selecionado);
        });
  
        estrela.addEventListener("click", () => {
          selecionado = Number(estrela.dataset.estrela);
          preencherEstrelas(estrelas, selecionado);
        });
      });
    });
  
    function preencherEstrelas(estrelas, num) {
      estrelas.forEach((estrela) => {
        const val = Number(estrela.dataset.estrela);
        if (val <= num) {
          estrela.classList.add("selecionada");
        } else {
          estrela.classList.remove("selecionada");
        }
      });
    }
  
    // Botões enviar avaliação
    const botoesEnviar = document.querySelectorAll(".enviar-avaliacao");
  
    botoesEnviar.forEach((botao) => {
      botao.addEventListener("click", async () => {
        const cardId = botao.dataset.cardId;
        const avaliacaoDiv = document.querySelector(`.avaliacao[data-card-id="${cardId}"]`);
        const estrelas = avaliacaoDiv.querySelectorAll(".estrela");
        let nota = 0;
  
        estrelas.forEach((estrela) => {
          if (estrela.classList.contains("selecionada")) {
            nota = Number(estrela.dataset.estrela);
          }
        });
  
        if (nota === 0) {
          alert("Por favor, selecione uma nota antes de enviar.");
          return;
        }

        try {
          const response = await fetch(`/api/receitas/${cardId}/avaliar`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ avaliacao: nota })
          });

          const result = await response.json();
          
          if (response.ok) {
            alert(`Avaliação enviada! Você deu ${nota} estrela(s) para a receita.`);
          } else {
            alert(result.erro || 'Erro ao enviar avaliação');
          }
        } catch (error) {
          console.error('Erro ao enviar avaliação:', error);
          alert('Erro de conexão. Tente novamente.');
        }
  
        // Resetar avaliação
        estrelas.forEach((estrela) => estrela.classList.remove("selecionada"));
      });
    });
}
  