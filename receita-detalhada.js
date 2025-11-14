function adicionarComentario() {
  const nomeInput = document.getElementById('nome-usuario');
  const comentarioInput = document.getElementById('novo-comentario');
  const listaComentarios = document.getElementById('comentarios-lista');
  const avisoComentarios = listaComentarios.querySelector('.aviso-comentarios');
 
  const nome = nomeInput.value.trim() || 'Anônimo';
  const comentario = comentarioInput.value.trim();
 
  if (comentario === '') {
      alert('Por favor, escreva um comentário antes de enviar.');
      return;
  }
 
  // Remove o aviso se ele existir
  if (avisoComentarios) {
      avisoComentarios.remove();
  }
 
  // Cria o novo elemento de comentário
  const novoComentario = document.createElement('div');
  novoComentario.classList.add('comentario-item');
 
  const dataAtual = new Date().toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
  });
 
  novoComentario.innerHTML = `
      <div>
          <span class="comentario-autor">${nome}</span>
          <span class="comentario-data">em ${dataAtual}</span>
      </div>
      <p class="comentario-texto">${comentario}</p>
  `;
 
  // Adiciona o novo comentário ao topo da lista
  listaComentarios.prepend(novoComentario);
 
  // Limpa os campos
  nomeInput.value = '';
  comentarioInput.value = '';
 
  alert('Comentário adicionado com sucesso!');
}
 
// Função para simular o botão de voltar (apenas para fins de demonstração)
function voltar() {
  console.log('Botão Voltar clicado. Em um ambiente real, isso fecharia a janela ou voltaria para a página anterior.');
  // window.close() é a função original, mas pode não funcionar em todos os navegadores por questões de segurança.
}
 
// Adiciona o event listener para o botão de voltar (já está no HTML, mas é bom ter a função)
document.querySelector('.btn-voltar').addEventListener('click', voltar);