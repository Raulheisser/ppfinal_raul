document.addEventListener('DOMContentLoaded', function() {
    let receitas = [];
    let receitaAtual = null;
    let avaliacaoSelecionada = 0;
 
    // Elementos do DOM
    const receitasContainer = document.getElementById('receitas-container');
    const detalheBox = document.getElementById('detalhe-receita');
    const overlay = document.getElementById('overlay');
    const filtroAvaliacao = document.getElementById('filtro-avaliacao');
    const filtroCategoria = document.getElementById('filtro-categoria');
 
    // Carregar receitas do backend
    async function carregarReceitas() {
        try {
            const response = await fetch('http://localhost:3000/api/receitas');
            receitas = await response.json();
           
            // Adicionar avaliações mock se não existirem
            receitas.forEach(receita => {
                if (!receita.avaliacoes) {
                    receita.avaliacoes = [];
                    // Adicionar algumas avaliações mock
                    const numAvaliacoes = Math.floor(Math.random() * 10) + 1;
                    for (let i = 0; i < numAvaliacoes; i++) {
                        receita.avaliacoes.push(Math.floor(Math.random() * 5) + 1);
                    }
                }
            });
           
            exibirReceitas(receitas);
        } catch (error) {
            console.error('Erro ao carregar receitas:', error);
            receitasContainer.innerHTML = '<p style="text-align: center; color: white;">Erro ao carregar receitas.</p>';
        }
    }
 
    // Calcular média de avaliação
    function calcularMediaAvaliacao(avaliacoes) {
        if (!avaliacoes || avaliacoes.length === 0) return 0;
        const soma = avaliacoes.reduce((acc, nota) => acc + nota, 0);
        return (soma / avaliacoes.length).toFixed(1);
    }
 
    // Gerar estrelas para exibição
    function gerarEstrelas(media) {
        const estrelas = Math.round(media);
        return '★'.repeat(estrelas) + '☆'.repeat(5 - estrelas);
    }
 
    // Filtrar receitas
    function filtrarReceitas() {
        const filtroAval = filtroAvaliacao.value;
        const filtroCat = filtroCategoria.value;
       
        let receitasFiltradas = receitas.filter(receita => {
            const media = calcularMediaAvaliacao(receita.avaliacoes);
            const passaAvaliacao = filtroAval === 'todas' || media >= parseFloat(filtroAval);
            const passaCategoria = filtroCat === 'todas' || receita.nutriente === filtroCat;
           
            return passaAvaliacao && passaCategoria;
        });
 
        // Ordenar por avaliação (maior para menor)
        receitasFiltradas.sort((a, b) => {
            const mediaA = calcularMediaAvaliacao(a.avaliacoes);
            const mediaB = calcularMediaAvaliacao(b.avaliacoes);
            return mediaB - mediaA;
        });
 
        exibirReceitas(receitasFiltradas);
    }
 
    // Exibir receitas
    function exibirReceitas(receitasParaExibir) {
        if (receitasParaExibir.length === 0) {
            receitasContainer.innerHTML = '<p style="text-align: center; color: white; grid-column: 1/-1;">Nenhuma receita encontrada com os filtros selecionados.</p>';
            return;
        }
 
        receitasContainer.innerHTML = receitasParaExibir.map(receita => {
            const media = calcularMediaAvaliacao(receita.avaliacoes);
            const estrelas = gerarEstrelas(media);
            const categoria = getCategoriaLabel(receita.nutriente);
           
            return `
                <div class="receita-item" onclick="abrirDetalhe(${receita.id})">
                    <img src="${receita.imagem}" alt="${receita.titulo}" class="receita-imagem">
                    <div class="receita-conteudo">
                        <h3 class="receita-titulo">${receita.titulo}</h3>
                        <span class="receita-categoria">${categoria}</span>
                        <div class="receita-avaliacao">
                            <span class="estrelas-display">${estrelas}</span>
                            <span class="media-nota">${media} (${receita.avaliacoes.length})</span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
 
    // Obter label da categoria
    function getCategoriaLabel(nutriente) {
        const labels = {
            'proteina': 'Proteína',
            'carbo': 'Carboidrato',
            'gordura': 'Gordura',
            'vegetais': 'Vegetais',
            'frutas': 'Frutas'
        };
        return labels[nutriente] || nutriente;
    }
 
    // Abrir detalhes da receita
    window.abrirDetalhe = function(id) {
        receitaAtual = receitas.find(r => r.id === id);
        if (!receitaAtual) return;
 
        const media = calcularMediaAvaliacao(receitaAtual.avaliacoes);
       
        document.getElementById('receita-titulo').textContent = receitaAtual.titulo;
        document.getElementById('receita-imagem').src = receitaAtual.imagem;
        document.getElementById('receita-imagem').alt = receitaAtual.titulo;
       
        // Ingredientes
        const ingredientesList = document.getElementById('receita-ingredientes');
        ingredientesList.innerHTML = receitaAtual.ingredientes.map(ing => `<li>${ing}</li>`).join('');
       
        // Preparo
        document.getElementById('receita-preparo').textContent = receitaAtual.preparo;
       
        // Média de avaliação
        document.getElementById('media-estrelas').textContent = `Média: ${media} ★`;
        document.getElementById('total-avaliacoes').textContent = `(${receitaAtual.avaliacoes.length} avaliações)`;
       
        // Reset das estrelas de avaliação
        avaliacaoSelecionada = 0;
        document.querySelectorAll('.estrela').forEach(estrela => {
            estrela.classList.remove('ativa');
        });
       
        detalheBox.classList.remove('hidden');
        overlay.classList.remove('hidden');
    };
 
    // Fechar detalhes
    window.fecharDetalhe = function() {
        detalheBox.classList.add('hidden');
        overlay.classList.add('hidden');
        receitaAtual = null;
        avaliacaoSelecionada = 0;
    };
 
    // Sistema de avaliação por estrelas
    document.querySelectorAll('.estrela').forEach(estrela => {
        estrela.addEventListener('click', function() {
            avaliacaoSelecionada = parseInt(this.dataset.valor);
           
            // Atualizar visual das estrelas
            document.querySelectorAll('.estrela').forEach((e, index) => {
                if (index < avaliacaoSelecionada) {
                    e.classList.add('ativa');
                } else {
                    e.classList.remove('ativa');
                }
            });
        });
 
        estrela.addEventListener('mouseover', function() {
            const valor = parseInt(this.dataset.valor);
            document.querySelectorAll('.estrela').forEach((e, index) => {
                if (index < valor) {
                    e.style.color = '#f4c150';
                } else {
                    e.style.color = '#ddd';
                }
            });
        });
    });
 
    // Restaurar cor das estrelas ao sair do hover
    document.querySelector('.estrelas-avaliacao').addEventListener('mouseleave', function() {
        document.querySelectorAll('.estrela').forEach((e, index) => {
            if (index < avaliacaoSelecionada) {
                e.style.color = '#f4c150';
            } else {
                e.style.color = '#ddd';
            }
        });
    });
 
    // Enviar avaliação
    document.getElementById('btn-avaliar').addEventListener('click', async function() {
        if (!receitaAtual || avaliacaoSelecionada === 0) {
            alert('Por favor, selecione uma avaliação de 1 a 5 estrelas.');
            return;
        }
 
        try {
            const response = await fetch(`http://localhost:3000/api/receitas/${receitaAtual.id}/avaliar`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ avaliacao: avaliacaoSelecionada })
            });
 
            if (response.ok) {
                // Atualizar avaliação localmente
                receitaAtual.avaliacoes.push(avaliacaoSelecionada);
               
                // Atualizar exibição
                const novaMedia = calcularMediaAvaliacao(receitaAtual.avaliacoes);
                document.getElementById('media-estrelas').textContent = `Média: ${novaMedia} ★`;
                document.getElementById('total-avaliacoes').textContent = `(${receitaAtual.avaliacoes.length} avaliações)`;
               
                // Recarregar lista de receitas para refletir nova ordenação
                exibirReceitas(receitas);
               
                alert('Avaliação enviada com sucesso!');
                avaliacaoSelecionada = 0;
                document.querySelectorAll('.estrela').forEach(estrela => {
                    estrela.classList.remove('ativa');
                    estrela.style.color = '#ddd';
                });
            } else {
                alert('Erro ao enviar avaliação. Tente novamente.');
            }
        } catch (error) {
            console.error('Erro ao enviar avaliação:', error);
            alert('Erro de conexão. Tente novamente.');
        }
    });
 
    // Event listeners para filtros
    filtroAvaliacao.addEventListener('change', filtrarReceitas);
    filtroCategoria.addEventListener('change', filtrarReceitas);
 
    // Fechar modal ao clicar no overlay
    overlay.addEventListener('click', fecharDetalhe);
 
    // Carregar receitas ao inicializar
    carregarReceitas();
}); 