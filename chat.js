// Respostas automáticas para cada opção
const respostasAutomaticas = {
  1: {
    titulo: "Informações sobre receitas 🍽️",
    resposta: "Ótima escolha! No Nutrilab você encontra receitas organizadas por nutrientes:\n\n• Proteínas: Receitas ricas em proteínas para fortalecer músculos\n• Carboidratos: Fontes de energia para seu dia a dia\n• Gorduras saudáveis: Essenciais para seu organismo\n• Vegetais: Ricos em fibras e vitaminas\n• Frutas: Doces naturais cheios de nutrientes\n\nVocê pode navegar pelas categorias na página de receitas e até mesmo comentar suas favoritas!",
    proximasOpcoes: [
      "Ver receitas por categoria",
      "Como comentar nas receitas",
      "Voltar ao menu principal"
    ]
  },
  2: {
    titulo: "Dicas nutricionais 💡",
    resposta: "Aqui estão algumas dicas importantes para uma alimentação saudável:\n\n🥗 Consuma pelo menos 5 porções de frutas e vegetais por dia\n🥛 Beba bastante água (pelo menos 2 litros por dia)\n🍞 Prefira carboidratos integrais\n🥩 Inclua proteínas magras em suas refeições\n🥑 Não tenha medo das gorduras boas (azeite, castanhas, abacate)\n⏰ Faça refeições regulares, evitando pular o café da manhã\n\nLembre-se: cada pessoa é única! Consulte sempre um nutricionista.",
    proximasOpcoes: [
      "Mais dicas de alimentação",
      "Como calcular minha necessidade calórica",
      "Voltar ao menu principal"
    ]
  },
  3: {
    titulo: "Como usar o site 📱",
    resposta: "Vou te ajudar a navegar pelo Nutrilab:\n\n🏠 Página Inicial: Apresentação do site\n👤 Cadastro/Login: Crie sua conta para uma experiência personalizada\n🍽️ Receitas: Explore receitas por categoria de nutrientes\n💬 Chat: Você está aqui! Tire suas dúvidas\n\nDicas especiais:\n• Clique em 'Ver Receita' para detalhes completos\n• Use 'Comentários' para interagir com outros usuários\n• Todas as suas interações são salvas localmente",
    proximasOpcoes: [
      "Como criar uma conta",
      "Como navegar pelas receitas",
      "Voltar ao menu principal"
    ]
  },
  4: {
    titulo: "Contato com nutricionista 👩‍⚕️",
    resposta: "Para um atendimento personalizado com nossos nutricionistas:\n\n📞 Telefone: (11) 99999-9999\n📧 Email: nutricao@nutrilab.com.br\n🕒 Horário de atendimento: Segunda a Sexta, 8h às 18h\n\n💡 Dica: Prepare suas dúvidas antes da consulta!\n\nServiços disponíveis:\n• Consulta nutricional personalizada\n• Plano alimentar individualizado\n• Acompanhamento de resultados\n• Orientação para casos especiais",
    proximasOpcoes: [
      "Agendar consulta",
      "Valores das consultas",
      "Voltar ao menu principal"
    ]
  },
  5: {
    titulo: "Outras dúvidas ❓",
    resposta: "Estou aqui para ajudar com qualquer dúvida!\n\nVocê pode:\n• Digitar sua pergunta no campo abaixo\n• Escolher uma das opções que aparecerão\n• Voltar ao menu principal a qualquer momento\n\nAlgumas dúvidas frequentes:\n❓ Como funciona o sistema de comentários?\n❓ Posso salvar minhas receitas favoritas?\n❓ O site funciona no celular?\n❓ Como entrar em contato?\n\nDigite sua dúvida ou escolha uma opção abaixo:",
    proximasOpcoes: [
      "Dúvidas técnicas sobre o site",
      "Problemas com cadastro/login",
      "Voltar ao menu principal"
    ]
  }
};

let chatAtivo = false;
let opcaoAtual = null;

function escolherOpcao(numero) {
  const chat = document.querySelector('.chat');
  const opcoesMenu = document.getElementById('opcoes-menu');
  
  // Adicionar mensagem do usuário
  adicionarMensagem(`${numero}. ${getTextoOpcao(numero)}`, 'user');
  
  // Esconder menu de opções
  opcoesMenu.style.display = 'none';
  
  // Adicionar resposta automática após um pequeno delay
  setTimeout(() => {
    const resposta = respostasAutomaticas[numero];
    if (resposta) {
      adicionarMensagem(resposta.resposta, 'bot');
      
      // Mostrar próximas opções
      setTimeout(() => {
        mostrarProximasOpcoes(resposta.proximasOpcoes, numero);
      }, 1000);
    }
  }, 500);
  
  opcaoAtual = numero;
  chatAtivo = true;
}

function getTextoOpcao(numero) {
  const opcoes = {
    1: "Informações sobre receitas",
    2: "Dicas nutricionais", 
    3: "Como usar o site",
    4: "Contato com nutricionista",
    5: "Outras dúvidas"
  };
  return opcoes[numero] || "Opção desconhecida";
}

function mostrarProximasOpcoes(opcoes, opcaoAnterior) {
  const chat = document.querySelector('.chat');
  const opcoesDiv = document.createElement('div');
  opcoesDiv.className = 'opcoes-menu proximas-opcoes';
  
  opcoes.forEach((opcao, index) => {
    const btn = document.createElement('button');
    btn.className = 'opcao-btn';
    btn.textContent = opcao;
    btn.onclick = () => processarProximaOpcao(opcao, opcaoAnterior);
    opcoesDiv.appendChild(btn);
  });
  
  chat.appendChild(opcoesDiv);
  chat.scrollTop = chat.scrollHeight;
}

function processarProximaOpcao(opcao, opcaoAnterior) {
  // Remover botões de opções
  const proximasOpcoes = document.querySelector('.proximas-opcoes');
  if (proximasOpcoes) {
    proximasOpcoes.remove();
  }
  
  // Adicionar mensagem do usuário
  adicionarMensagem(opcao, 'user');
  
  // Processar resposta baseada na opção
  setTimeout(() => {
    if (opcao.includes("Voltar ao menu principal")) {
      voltarMenuPrincipal();
    } else {
      // Resposta genérica para sub-opções
      const respostaSubOpcao = gerarRespostaSubOpcao(opcao, opcaoAnterior);
      adicionarMensagem(respostaSubOpcao, 'bot');
      
      setTimeout(() => {
        mostrarOpcaoVoltar();
      }, 1000);
    }
  }, 500);
}

function gerarRespostaSubOpcao(opcao, opcaoAnterior) {
  // Respostas específicas para sub-opções
  const respostasEspecificas = {
    "Ver receitas por categoria": "Para ver receitas por categoria, vá até a página 'Receitas' no menu principal. Lá você encontrará botões para cada tipo de nutriente: Proteína, Carboidrato, Gordura, Vegetais e Frutas. Clique no que mais te interessa!",
    "Como comentar nas receitas": "Para comentar em uma receita: 1) Vá para a página de receitas, 2) Clique no botão 'Comentários' em qualquer receita, 3) Escreva seu comentário e seu nome, 4) Clique em 'Enviar Comentário'. Seus comentários ficam salvos no navegador!",
    "Mais dicas de alimentação": "Aqui estão mais dicas valiosas: 🌱 Varie as cores do seu prato, 🍽️ Mastigue devagar e saboreie, 🚫 Evite alimentos ultraprocessados, 🥗 Prepare suas próprias refeições quando possível, 📱 Use aplicativos para acompanhar sua hidratação!",
    "Como calcular minha necessidade calórica": "O cálculo da necessidade calórica depende de vários fatores: idade, sexo, peso, altura e nível de atividade física. Recomendo consultar um nutricionista para um cálculo preciso e personalizado. Entre em contato conosco!",
    "Como criar uma conta": "Para criar sua conta: 1) Clique em 'Cadastro' no menu, 2) Preencha seus dados, 3) Confirme o cadastro. Com sua conta você terá uma experiência mais personalizada no site!",
    "Como navegar pelas receitas": "Na página de receitas você pode: 🔍 Filtrar por tipo de nutriente, 👁️ Clicar em 'Ver Receita' para detalhes completos, 💬 Usar 'Comentários' para interagir, 📱 Tudo funciona perfeitamente no celular também!",
    "Agendar consulta": "Para agendar sua consulta: 📞 Ligue para (11) 99999-9999, 📧 Envie email para nutricao@nutrilab.com.br, ou 💬 Use nosso WhatsApp. Nossa equipe te ajudará a escolher o melhor horário!",
    "Valores das consultas": "Nossos valores são acessíveis e justos: 💰 Consulta inicial: R$ 120,00, 🔄 Retorno: R$ 80,00, 📋 Plano alimentar: R$ 60,00. Aceitamos diversos meios de pagamento. Entre em contato para mais informações!",
    "Dúvidas técnicas sobre o site": "Para problemas técnicos: 🔄 Tente atualizar a página, 🧹 Limpe o cache do navegador, 📱 Teste em outro dispositivo, 💻 Verifique sua conexão. Se persistir, entre em contato conosco!",
    "Problemas com cadastro/login": "Se está com problemas para entrar: ✅ Verifique se digitou email e senha corretamente, 🔄 Tente fazer um novo cadastro, 📧 Verifique sua caixa de email, 🆘 Entre em contato se precisar de ajuda!"
  };
  
  return respostasEspecificas[opcao] || "Obrigado pela sua pergunta! Nossa equipe está sempre trabalhando para melhorar sua experiência. Se precisar de mais ajuda, não hesite em entrar em contato conosco!";
}

function mostrarOpcaoVoltar() {
  const chat = document.querySelector('.chat');
  const voltarDiv = document.createElement('div');
  voltarDiv.className = 'opcoes-menu proximas-opcoes';
  
  const btnVoltar = document.createElement('button');
  btnVoltar.className = 'opcao-btn voltar-btn';
  btnVoltar.textContent = '🏠 Voltar ao menu principal';
  btnVoltar.onclick = voltarMenuPrincipal;
  
  voltarDiv.appendChild(btnVoltar);
  chat.appendChild(voltarDiv);
  chat.scrollTop = chat.scrollHeight;
}

function voltarMenuPrincipal() {
  // Remover opções anteriores
  const proximasOpcoes = document.querySelectorAll('.proximas-opcoes');
  proximasOpcoes.forEach(opcao => opcao.remove());
  
  // Adicionar mensagem do usuário
  adicionarMensagem('Voltar ao menu principal', 'user');
  
  setTimeout(() => {
    adicionarMensagem('Perfeito! Como posso ajudá-lo? Escolha uma das opções:', 'bot');
    
    setTimeout(() => {
      const opcoesMenu = document.getElementById('opcoes-menu');
      opcoesMenu.style.display = 'block';
    }, 500);
  }, 500);
  
  chatAtivo = false;
  opcaoAtual = null;
}

function adicionarMensagem(texto, tipo) {
  const chat = document.querySelector('.chat');
  const div = document.createElement('div');
  div.className = `message ${tipo}`;
  
  // Quebrar texto em parágrafos se contém \n
  const paragrafos = texto.split('\n');
  paragrafos.forEach(paragrafo => {
    if (paragrafo.trim()) {
      const p = document.createElement('p');
      p.textContent = paragrafo;
      div.appendChild(p);
    }
  });
  
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

function sendMessage() {
  const input = document.getElementById('messageInput');
  const message = input.value.trim();
  
  if (message !== '') {
    adicionarMensagem(message, 'user');
    input.value = '';
    
    // Resposta automática para mensagens livres
    setTimeout(() => {
      let resposta = "Obrigado pela sua mensagem! ";
      
      if (message.toLowerCase().includes('receita')) {
        resposta += "Vejo que você tem interesse em receitas. Que tal explorar nossa seção de receitas organizadas por nutrientes? Você pode acessar clicando no menu 'Receitas' ou escolhendo a opção 1 no nosso menu de chat.";
      } else if (message.toLowerCase().includes('nutrição') || message.toLowerCase().includes('alimentação')) {
        resposta += "Questões sobre nutrição são muito importantes! Recomendo consultar um de nossos nutricionistas para orientações personalizadas. Você pode escolher a opção 4 para mais informações de contato.";
      } else if (message.toLowerCase().includes('ajuda') || message.toLowerCase().includes('dúvida')) {
        resposta += "Estou aqui para ajudar! Você pode escolher uma das opções numeradas acima ou continuar digitando suas dúvidas. Nossa equipe está sempre pronta para auxiliá-lo.";
      } else {
        resposta += "Para melhor atendê-lo, recomendo usar as opções numeradas acima. Elas foram criadas para responder às dúvidas mais comuns de forma rápida e eficiente!";
      }
      
      adicionarMensagem(resposta, 'bot');
      
      if (!document.getElementById('opcoes-menu').style.display || document.getElementById('opcoes-menu').style.display === 'none') {
        setTimeout(() => {
          mostrarOpcaoVoltar();
        }, 1000);
      }
    }, 800);
  }
}

// Permitir envio com Enter
document.getElementById('messageInput').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    sendMessage();
  }
});
  