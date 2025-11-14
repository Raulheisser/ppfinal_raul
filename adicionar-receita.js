document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('form-receita');
    const mensagemDiv = document.getElementById('mensagem');
 
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
 
        // Coletar dados do formulário
        const formData = new FormData(form);
        const ingredientesTexto = formData.get('ingredientes');
       
        // Converter ingredientes de texto para array
        const ingredientes = ingredientesTexto
            .split('\n')
            .map(item => item.trim())
            .filter(item => item.length > 0);
 
        const receita = {
            titulo: formData.get('titulo'),
            nutriente: formData.get('nutriente'),
            imagem: formData.get('imagem') || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
            ingredientes: ingredientes,
            preparo: formData.get('preparo')
        };
 
        try {
            // Enviar dados para o backend
            const response = await fetch('http://localhost:3000/api/receitas', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(receita)
            });
 
            const result = await response.json();
 
            if (response.ok) {
                mostrarMensagem('Receita adicionada com sucesso!', 'sucesso');
                form.reset();
               
                // Redirecionar para a página de receitas após 2 segundos
                setTimeout(() => {
                    window.location.href = 'receitas.html';
                }, 2000);
            } else {
                mostrarMensagem(result.erro || 'Erro ao adicionar receita', 'erro');
            }
        } catch (error) {
            console.error('Erro:', error);
            mostrarMensagem('Erro de conexão. Tente novamente.', 'erro');
        }
    });
 
    function mostrarMensagem(texto, tipo) {
        mensagemDiv.textContent = texto;
        mensagemDiv.className = `mensagem ${tipo}`;
        mensagemDiv.classList.remove('hidden');
 
        // Esconder mensagem após 5 segundos
        setTimeout(() => {
            mensagemDiv.classList.add('hidden');
        }, 5000);
    }
});
 