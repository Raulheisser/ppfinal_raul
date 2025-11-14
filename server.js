const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// Servir arquivos estáticos do frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// Dados mock para receitas
let receitas = [
  {
    id: 1,
    titulo: "Frango Grelhado com Legumes",
    nutriente: "proteina",
    imagem: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop",
    ingredientes: [
      "500g de peito de frango",
      "2 abobrinhas médias",
      "1 pimentão vermelho",
      "1 pimentão amarelo",
      "2 colheres de sopa de azeite",
      "Sal e pimenta a gosto",
      "Ervas finas"
    ],
    preparo: "Tempere o frango com sal, pimenta e ervas. Grelhe por 6-8 minutos de cada lado. Corte os legumes em fatias e refogue no azeite por 5 minutos. Sirva o frango acompanhado dos legumes.",
    avaliacoes: [5, 4, 5, 3, 4, 5, 4, 3, 5, 4]
  },
  {
    id: 2,
    titulo: "Arroz Integral com Quinoa",
    nutriente: "carbo",
    imagem: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop",
    ingredientes: [
      "1 xícara de arroz integral",
      "1/2 xícara de quinoa",
      "2 xícaras de água",
      "1 colher de chá de sal",
      "1 colher de sopa de azeite",
      "Cebolinha picada"
    ],
    preparo: "Lave o arroz e a quinoa. Em uma panela, aqueça o azeite e refogue rapidamente os grãos. Adicione a água e o sal, cozinhe por 25 minutos em fogo baixo. Finalize com cebolinha.",
    avaliacoes: [4, 3, 4, 5, 3, 4, 4, 3, 5]
  },
  {
    id: 3,
    titulo: "Salada de Abacate com Castanhas",
    nutriente: "gordura",
    imagem: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop",
    ingredientes: [
      "2 abacates maduros",
      "1/4 xícara de castanhas do Pará",
      "1/4 xícara de nozes",
      "Folhas de rúcula",
      "2 colheres de sopa de azeite extra virgem",
      "1 limão (suco)",
      "Sal e pimenta a gosto"
    ],
    preparo: "Corte os abacates em cubos. Pique grosseiramente as castanhas. Misture todos os ingredientes em uma tigela. Tempere com azeite, limão, sal e pimenta. Sirva imediatamente.",
    avaliacoes: [5, 5, 4, 5, 4, 5, 3, 4, 5, 5, 4]
  },
  {
    id: 4,
    titulo: "Refogado de Espinafre com Alho",
    nutriente: "vegetais",
    imagem: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=300&fit=crop",
    ingredientes: [
      "500g de espinafre fresco",
      "4 dentes de alho",
      "3 colheres de sopa de azeite",
      "Sal a gosto",
      "Pimenta do reino",
      "Suco de 1/2 limão"
    ],
    preparo: "Lave bem o espinafre e escorra. Aqueça o azeite e doure o alho laminado. Adicione o espinafre e refogue por 3 minutos. Tempere com sal, pimenta e finalize com limão.",
    avaliacoes: [4, 4, 3, 4, 5, 3, 4, 4, 3]
  },
  {
    id: 5,
    titulo: "Smoothie de Frutas Vermelhas",
    nutriente: "frutas",
    imagem: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop",
    ingredientes: [
      "1 xícara de morangos",
      "1/2 xícara de mirtilos",
      "1/2 xícara de framboesas",
      "1 banana",
      "1 xícara de leite de coco",
      "1 colher de sopa de mel",
      "Gelo a gosto"
    ],
    preparo: "Bata todos os ingredientes no liquidificador até obter uma mistura homogênea. Adicione gelo se desejar uma consistência mais gelada. Sirva imediatamente em copos altos.",
    avaliacoes: [5, 4, 5, 5, 4, 5, 3, 4, 5, 4, 5, 5]
  },
  {
    id: 6,
    titulo: "Omelete de Claras com Vegetais",
    nutriente: "proteina",
    imagem: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop",
    ingredientes: [
      "6 claras de ovo",
      "1 tomate picado",
      "1/2 cebola picada",
      "Espinafre a gosto",
      "1 colher de sopa de azeite",
      "Sal e orégano",
      "Queijo cottage (opcional)"
    ],
    preparo: "Bata as claras com sal. Refogue os vegetais no azeite. Despeje as claras na frigideira, adicione os vegetais e dobre ao meio. Cozinhe por 2-3 minutos de cada lado.",
    avaliacoes: [4, 3, 4, 4, 3, 4, 5, 3, 4]
  }
];

// Dados mock para usuários (em memória)

let mensagens = [];

// Rota para buscar receitas
app.get('/api/receitas', (req, res) => {
  // Primeiro buscar receitas do banco de dados
  const buscarReceitas = 'SELECT * FROM receitas ORDER BY criado_em DESC';
  db.query(buscarReceitas, (err, results) => {
    if (err) {
      console.error('Erro ao buscar receitas:', err);
      // Se houver erro, retorna as receitas mock
      return res.json(receitas);
    }

    // Converter ingredientes de string para array se necessário
    const receitasDB = results.map(receita => ({
      ...receita,
      ingredientes: typeof receita.ingredientes === 'string' ? 
        receita.ingredientes.split('\n').filter(item => item.trim()) : 
        receita.ingredientes,
      avaliacoes: [] // Por enquanto, sem avaliações do banco
    }));

    // Combinar receitas do banco com as mock
    const todasReceitas = [...receitasDB, ...receitas];
    res.json(todasReceitas);
  });
});

// Rota para adicionar nova receita
app.post('/api/receitas', (req, res) => {
  const { titulo, nutriente, imagem, ingredientes, preparo } = req.body;
  
  if (!titulo || !nutriente || !ingredientes || !preparo) {
    return res.status(400).json({ erro: 'Preencha todos os campos obrigatórios.' });
  }

  // Converter ingredientes para string se for array
  const ingredientesString = Array.isArray(ingredientes) ? 
    ingredientes.join('\n') : 
    ingredientes;

  const imagemUrl = imagem || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop';

  // Inserir receita no banco de dados
  const inserirReceita = 'INSERT INTO receitas (titulo, nutriente, imagem, ingredientes, preparo) VALUES (?, ?, ?, ?, ?)';
  db.query(inserirReceita, [titulo, nutriente, imagemUrl, ingredientesString, preparo], (err, result) => {
    if (err) {
      console.error('Erro ao inserir receita:', err);
      return res.status(500).json({ erro: 'Erro ao adicionar receita.' });
    }

    const novaReceita = {
      id: result.insertId,
      titulo,
      nutriente,
      imagem: imagemUrl,
      ingredientes: Array.isArray(ingredientes) ? ingredientes : ingredientes.split('\n').filter(item => item.trim()),
      preparo,
      avaliacoes: []
    };

    res.status(201).json({ mensagem: 'Receita adicionada com sucesso!', receita: novaReceita });
  });
});

// Rota para avaliar receita
app.post('/api/receitas/:id/avaliar', (req, res) => {
  const receitaId = parseInt(req.params.id);
  const { avaliacao } = req.body;
  
  if (!avaliacao || avaliacao < 1 || avaliacao > 5) {
    return res.status(400).json({ erro: 'Avaliação deve ser entre 1 e 5.' });
  }

  const receita = receitas.find(r => r.id === receitaId);
  if (!receita) {
    return res.status(404).json({ erro: 'Receita não encontrada.' });
  }

  if (!receita.avaliacoes) {
    receita.avaliacoes = [];
  }
  
  receita.avaliacoes.push(avaliacao);
  res.json({ mensagem: 'Avaliação adicionada com sucesso!' });
});

// Rota para listar usuários
app.get('/api/usuarios', (req, res) => {
  const buscarUsuarios = 'SELECT id, nome, email, criado_em FROM usuarios';
  db.query(buscarUsuarios, (err, results) => {
    if (err) {
      console.error('Erro ao buscar usuários:', err);
      return res.status(500).json({ erro: 'Erro interno do servidor.' });
    }

    res.json(results);
  });
});

// Rota para editar usuário
app.put('/api/usuarios/:id', (req, res) => {
  const usuarioId = parseInt(req.params.id);
  const { nome, email } = req.body;
  
  if (!nome || !email) {
    return res.status(400).json({ erro: 'Nome e email são obrigatórios.' });
  }

  // Verificar se o usuário existe
  const verificarUsuario = 'SELECT * FROM usuarios WHERE id = ?';
  db.query(verificarUsuario, [usuarioId], (err, results) => {
    if (err) {
      console.error('Erro ao verificar usuário:', err);
      return res.status(500).json({ erro: 'Erro interno do servidor.' });
    }

    if (results.length === 0) {
      return res.status(404).json({ erro: 'Usuário não encontrado.' });
    }

    // Verificar se email já existe em outro usuário
    const verificarEmail = 'SELECT * FROM usuarios WHERE email = ? AND id != ?';
    db.query(verificarEmail, [email, usuarioId], (err, results) => {
      if (err) {
        console.error('Erro ao verificar email:', err);
        return res.status(500).json({ erro: 'Erro interno do servidor.' });
      }

      if (results.length > 0) {
        return res.status(400).json({ erro: 'Email já está em uso por outro usuário.' });
      }

      // Atualizar usuário
      const atualizarUsuario = 'UPDATE usuarios SET nome = ?, email = ? WHERE id = ?';
      db.query(atualizarUsuario, [nome, email, usuarioId], (err, result) => {
        if (err) {
          console.error('Erro ao atualizar usuário:', err);
          return res.status(500).json({ erro: 'Erro ao atualizar usuário.' });
        }

        // Buscar usuário atualizado
        const buscarUsuarioAtualizado = 'SELECT id, nome, email, criado_em FROM usuarios WHERE id = ?';
        db.query(buscarUsuarioAtualizado, [usuarioId], (err, results) => {
          if (err) {
            console.error('Erro ao buscar usuário atualizado:', err);
            return res.status(500).json({ erro: 'Erro interno do servidor.' });
          }

          res.json({ 
            mensagem: 'Usuário atualizado com sucesso!', 
            usuario: results[0] 
          });
        });
      });
    });
  });
});

// Rota para deletar usuário
app.delete('/api/usuarios/:id', (req, res) => {
  const usuarioId = parseInt(req.params.id);
  
  // Verificar se o usuário existe
  const verificarUsuario = 'SELECT * FROM usuarios WHERE id = ?';
  db.query(verificarUsuario, [usuarioId], (err, results) => {
    if (err) {
      console.error('Erro ao verificar usuário:', err);
      return res.status(500).json({ erro: 'Erro interno do servidor.' });
    }

    if (results.length === 0) {
      return res.status(404).json({ erro: 'Usuário não encontrado.' });
    }

    // Deletar usuário
    const deletarUsuario = 'DELETE FROM usuarios WHERE id = ?';
    db.query(deletarUsuario, [usuarioId], (err, result) => {
      if (err) {
        console.error('Erro ao deletar usuário:', err);
        return res.status(500).json({ erro: 'Erro ao deletar usuário.' });
      }

      res.json({ mensagem: 'Usuário deletado com sucesso!' });
    });
  });
});

// Rota de cadastro de usuário
app.post('/api/cadastrar', (req, res) => {
  const { nome, email, senha } = req.body;
  if (!nome || !email || !senha) {
    return res.status(400).json({ erro: 'Preencha todos os campos.' });
  }

  // Verificar se usuário já existe
  const verificarUsuario = 'SELECT * FROM usuarios WHERE email = ?';
  db.query(verificarUsuario, [email], (err, results) => {
    if (err) {
      console.error('Erro ao verificar usuário:', err);
      return res.status(500).json({ erro: 'Erro interno do servidor.' });
    }

    if (results.length > 0) {
      return res.status(400).json({ erro: 'Email já cadastrado.' });
    }

    // Inserir novo usuário
    const inserirUsuario = 'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)';
    db.query(inserirUsuario, [nome, email, senha], (err, result) => {
      if (err) {
        console.error('Erro ao cadastrar usuário:', err);
        return res.status(500).json({ erro: 'Erro ao cadastrar usuário.' });
      }

      res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso!' });
    });
  });
});

// Rota de login
app.post('/api/login', (req, res) => {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ erro: 'Preencha todos os campos.' });
  }

  const buscarUsuario = 'SELECT * FROM usuarios WHERE email = ? AND senha = ?';
  db.query(buscarUsuario, [email, senha], (err, results) => {
    if (err) {
      console.error('Erro ao buscar usuário:', err);
      return res.status(500).json({ erro: 'Erro interno do servidor.' });
    }

    if (results.length === 0) {
      return res.status(401).json({ erro: 'Email ou senha inválidos.' });
    }

    const usuario = results[0];
    res.json({ 
      mensagem: 'Login realizado com sucesso!', 
      usuario: { 
        id: usuario.id, 
        nome: usuario.nome, 
        email: usuario.email 
      } 
    });
  });
});

// Rota para enviar mensagem
app.post('/api/mensagem', (req, res) => {
  const { usuario, texto } = req.body;
  if (!usuario || !texto) {
    return res.status(400).json({ erro: 'Preencha todos os campos.' });
  }

  const novaMensagem = {
    id: mensagens.length + 1,
    usuario,
    texto,
    data: new Date().toISOString()
  };

  mensagens.push(novaMensagem);
  res.status(201).json({ mensagem: 'Mensagem enviada com sucesso!' });
});

// Rota para listar mensagens
app.get('/api/mensagens', (req, res) => {
  res.json(mensagens.reverse());
});

// Rota para servir páginas HTML
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/inicial.html'));
});

app.get('/receitas', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/receitas.html'));
});

app.get('/adicionar-receita', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/adicionar-receita.html'));
});

app.get('/chat', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/chat.html'));
});

app.get('/principal', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/principal.html'));
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/login.html'));
});

app.get('/gerenciar-usuarios', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/gerenciar-usuarios.html'));
});

app.get('/cadastro', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/cadastrousu.html'));
});

// Inicia o servidor
app.listen(3000, '0.0.0.0', () => {
  console.log('Servidor rodando em http://localhost:3000');
  console.log('Site disponível em:');
  console.log('- Página inicial: http://localhost:3000/');
  console.log('- Receitas: http://localhost:3000/receitas');
  console.log('- Adicionar Receita: http://localhost:3000/adicionar-receita');
  console.log('- Gerenciar Usuários: http://localhost:3000/gerenciar-usuarios');
  console.log('- Chat: http://localhost:3000/chat');
  console.log('- Principal: http://localhost:3000/principal');
});

