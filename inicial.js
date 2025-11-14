
const resumos = {
  proteina: {
    titulo: "Proteína",
    conteudo: "Essenciais para músculos e tecidos. Exemplos: carne, ovos, feijão."
  },
  carbo: {
    titulo: "Carboidrato",
    conteudo: "Fonte de energia. Exemplos: arroz, pão, massas."
  },
  vegetais: {
    titulo: "Vegetais",
    conteudo: "Ricos em fibras e nutrientes. Exemplos: alface, cenoura, espinafre."
  },
  frutas: {
    titulo: "Frutas",
    conteudo: "Vitaminas e minerais importantes. Exemplos: maçã, banana, laranja."
  }
};

// Seleção de elementos do DOM
const resumoBox = document.getElementById('resumo-box');
const resumoTitulo = document.getElementById('resumo-titulo');
const resumoConteudo = document.getElementById('resumo-conteudo');
const btnFecharResumo = document.getElementById('btn-fechar-resumo');

// Função para mostrar resumo
function mostrarResumo(tipo) {
  if (resumos[tipo]) {
    resumoTitulo.textContent = resumos[tipo].titulo;
    resumoConteudo.textContent = resumos[tipo].conteudo;
    resumoBox.classList.remove('hidden');
  }
}

// Evento para fechar a caixa de resumo
btnFecharResumo.addEventListener('click', () => {
  resumoBox.classList.add('hidden');
});

// Evento para os botões de nutrientes
document.querySelectorAll('.nutriente-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    mostrarResumo(btn.dataset.nutriente);
  });
});
