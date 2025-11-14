
// ALTERE A SENHA AQUI:
const SENHA_CORRETA = "admin125";

document.addEventListener('DOMContentLoaded', function() {
    // Elementos do modal de senha
    const modalSenha = document.getElementById('modal-senha');
    const overlaySenha = document.getElementById('overlay-senha');
    const formSenha = document.getElementById('form-senha');
    const inputSenha = document.getElementById('input-senha');
    const erroSenha = document.getElementById('erro-senha');
    const conteudoPagina = document.getElementById('conteudo-pagina');

    // O BLOQUEIO É SEMPRE ATIVADO AO CARREGAR A PÁGINA
    modalSenha.style.display = 'flex';
    overlaySenha.style.display = 'block';
    
    if (inputSenha) {
        inputSenha.focus();
    }

    // Event listener para o formulário de senha
    formSenha.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const senhaDigitada = inputSenha.value;
        
        if (senhaDigitada === SENHA_CORRETA) {
            liberarAcesso();
        } else {
            erroSenha.classList.remove('hidden');
            inputSenha.value = '';
            inputSenha.focus();
            
            const modalContent = document.querySelector('.modal-senha-content');
            modalContent.classList.add('shake');
            setTimeout(() => {
                modalContent.classList.remove('shake');
            }, 500);
            
            setTimeout(() => {
                erroSenha.classList.add('hidden');
            }, 3000);
        }
    });

    function liberarAcesso() {
        modalSenha.style.display = 'none';
        overlaySenha.style.display = 'none';
        conteudoPagina.classList.remove('conteudo-bloqueado');
        inicializarPagina();
    }

    function inicializarPagina() {
        let usuarios = [];
        let usuarioEditando = null;
        let usuarioExcluindo = null;
     
        const usuariosLista = document.getElementById('usuarios-lista');
        const loading = document.getElementById('loading');
        const semUsuarios = document.getElementById('sem-usuarios');
        const btnAtualizar = document.getElementById('btn-atualizar');
        const mensagemDiv = document.getElementById('mensagem');
       
        const modalEdicao = document.getElementById('modal-edicao');
        const modalExclusao = document.getElementById('modal-exclusao');
        const overlay = document.getElementById('overlay');
       
        const formEdicao = document.getElementById('form-edicao');
        const editNome = document.getElementById('edit-nome');
        const editEmail = document.getElementById('edit-email');
        const btnCancelar = document.getElementById('btn-cancelar');
       
        const nomeUsuarioExclusao = document.getElementById('nome-usuario-exclusao');
        const btnConfirmarExclusao = document.getElementById('btn-confirmar-exclusao');
        const btnCancelarExclusao = document.getElementById('btn-cancelar-exclusao');
     
        // Carregar usuários da API
        async function carregarUsuarios() {
            mostrarLoading(true);
            try {
                const response = await fetch('http://localhost:3000/api/usuarios');
                usuarios = await response.json();
                exibirUsuarios();
            } catch (error) {
                console.error('Erro ao carregar usuários:', error);
                mostrarMensagem('Erro ao carregar usuários. Tente novamente.', 'erro');
            } finally {
                mostrarLoading(false);
            }
        }
     
        // Exibir usuários na lista
        function exibirUsuarios() {
            if (usuarios.length === 0) {
                usuariosLista.classList.add('hidden');
                semUsuarios.classList.remove('hidden');
                return;
            }
     
            semUsuarios.classList.add('hidden');
            usuariosLista.classList.remove('hidden');
     
            usuariosLista.innerHTML = usuarios.map(usuario => `
                <div class="usuario-item">
                    <div class="usuario-info">
                        <div class="usuario-dados">
                            <div class="usuario-nome">${usuario.name || usuario.nome || 'Sem nome'}</div>
                            <div class="usuario-email">${usuario.email || 'Sem email'}</div>
                            <div class="usuario-id">ID: ${usuario.id}</div>
                        </div>
                        <div class="usuario-acoes">
                            <button class="btn-editar" data-id="${usuario.id}">Editar</button>
                            <button class="btn-excluir" data-id="${usuario.id}">Excluir</button>
                        </div>
                    </div>
                </div>
            `).join('');

            document.querySelectorAll('.btn-editar').forEach(button => {
                button.addEventListener('click', (e) => {
                    const id = parseInt(e.currentTarget.dataset.id);
                    abrirModalEdicao(id);
                });
            });

            document.querySelectorAll('.btn-excluir').forEach(button => {
                button.addEventListener('click', (e) => {
                    const id = parseInt(e.currentTarget.dataset.id);
                    abrirModalExclusao(id);
                });
            });
        }
     
        // Mostrar/esconder loading
        function mostrarLoading(mostrar) {
            if (mostrar) {
                loading.classList.remove('hidden');
                usuariosLista.classList.add('hidden');
                semUsuarios.classList.add('hidden');
            } else {
                loading.classList.add('hidden');
            }
        }
     
        // Abrir modal de edição
        function abrirModalEdicao(usuarioId) {
            usuarioEditando = usuarios.find(u => u.id === usuarioId);
            if (!usuarioEditando) return;
     
            editNome.value = usuarioEditando.name || usuarioEditando.nome || '';
            editEmail.value = usuarioEditando.email || '';
     
            modalEdicao.classList.remove('hidden');
            overlay.classList.remove('hidden');
            editNome.focus();
        }
     
        // Fechar modal de edição
        function fecharModalEdicao() {
            modalEdicao.classList.add('hidden');
            overlay.classList.add('hidden');
            usuarioEditando = null;
            formEdicao.reset();
        }
     
        // Salvar edição do usuário
        formEdicao.addEventListener('submit', async function(e) {
            e.preventDefault();
           
            if (!usuarioEditando) return;
     
            const dadosAtualizados = {
                nome: editNome.value.trim(),
                email: editEmail.value.trim()
            };
     
            if (!dadosAtualizados.nome || !dadosAtualizados.email) {
                mostrarMensagem('Preencha todos os campos.', 'erro');
                return;
            }
     
            try {
                const response = await fetch(`http://localhost:3000/api/usuarios/${usuarioEditando.id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(dadosAtualizados)
                });
     
                const result = await response.json();
     
                if (response.ok) {
                    mostrarMensagem('Usuário atualizado com sucesso!', 'sucesso');
                    fecharModalEdicao();
                    carregarUsuarios();
                } else {
                    mostrarMensagem(result.erro || 'Erro ao atualizar usuário', 'erro');
                }
            } catch (error) {
                console.error('Erro ao atualizar usuário:', error);
                mostrarMensagem('Erro de conexão. Tente novamente.', 'erro');
            }
        });
     
        // Abrir modal de exclusão
        function abrirModalExclusao(usuarioId) {
            usuarioExcluindo = usuarios.find(u => u.id === usuarioId);
            if (!usuarioExcluindo) return;
     
            nomeUsuarioExclusao.textContent = usuarioExcluindo.name || usuarioExcluindo.nome || 'Usuário';
            modalExclusao.classList.remove('hidden');
            overlay.classList.remove('hidden');
        }
     
        // Fechar modal de exclusão
        function fecharModalExclusao() {
            modalExclusao.classList.add('hidden');
            overlay.classList.add('hidden');
            usuarioExcluindo = null;
        }
     
        // Confirmar exclusão do usuário
        btnConfirmarExclusao.addEventListener('click', async function() {
            if (!usuarioExcluindo) return;
     
            try {
                const response = await fetch(`http://localhost:3000/api/usuarios/${usuarioExcluindo.id}`, {
                    method: 'DELETE'
                });
     
                const result = await response.json();
     
                if (response.ok) {
                    mostrarMensagem('Usuário excluído com sucesso!', 'sucesso');
                    fecharModalExclusao();
                    carregarUsuarios();
                } else {
                    mostrarMensagem(result.erro || 'Erro ao excluir usuário', 'erro');
                }
            } catch (error) {
                console.error('Erro ao excluir usuário:', error);
                mostrarMensagem('Erro de conexão. Tente novamente.', 'erro');
            }
        });
     
        // Event listeners para botões de cancelar
        btnCancelar.addEventListener('click', fecharModalEdicao);
        btnCancelarExclusao.addEventListener('click', fecharModalExclusao);
     
        // Event listener para overlay (fechar modais)
        overlay.addEventListener('click', function() {
            fecharModalEdicao();
            fecharModalExclusao();
        });
     
        // Event listener para botão atualizar
        btnAtualizar.addEventListener('click', carregarUsuarios);
     
        // Função para mostrar mensagens
        function mostrarMensagem(texto, tipo) {
            mensagemDiv.textContent = texto;
            mensagemDiv.className = `mensagem ${tipo}`;
            mensagemDiv.classList.remove('hidden');
     
            setTimeout(() => {
                mensagemDiv.classList.add('hidden');
            }, 5000);
        }
     
        // Fechar modais com tecla ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                fecharModalEdicao();
                fecharModalExclusao();
            }
        });
     
        // Carregar usuários ao inicializar
        carregarUsuarios();
    }
});
