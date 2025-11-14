document.getElementById("cadastroForm").addEventListener("submit", async function(event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  const resposta = await fetch('http://localhost:3000/api/cadastrar', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ nome, email, senha })
  });
  console.log(resposta);
  const texto = await resposta.text();
  const msg = document.getElementById("cadastroMessage");
  msg.textContent = texto;
  msg.style.color = resposta.ok ? "green" : "red";
  alert(resposta.text);
});

 
  
  