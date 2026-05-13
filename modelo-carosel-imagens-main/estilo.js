let avaliacoes = [];

function enviarAvaliacao() {

  let nome = document.getElementById("nomeAvaliacao").value;
  let nota = document.getElementById("notaAvaliacao").value;
  let comentario = document.getElementById("comentarioAvaliacao").value;

  if (!nome || !comentario) {
    alert("Preencha todos os campos!");
    return;
  }

  avaliacoes.push({
    nome: nome,
    nota: nota,
    comentario: comentario
  });

  atualizarAvaliacoes();

  document.getElementById("nomeAvaliacao").value = "";
  document.getElementById("comentarioAvaliacao").value = "";
}

function atualizarAvaliacoes() {

  let lista = document.getElementById("listaAvaliacoes");
  lista.innerHTML = "";

  avaliacoes.forEach(a => {

    lista.innerHTML += `
      <li style="margin:10px 0; padding:10px; background:#fff; color:#000; border-radius:10px;">
        <b>${a.nome}</b> - ${"⭐".repeat(a.nota)} <br>
        ${a.comentario}
      </li>
    `;
  });
}