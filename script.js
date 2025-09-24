const inputEntradaTarefa = document.getElementById("entradaTarefa");
const botaoAdicionar = document.getElementById("botaoAdicionar");
const olListagemTarefas = document.getElementById("listagemTarefas");
const botaoPendentes = document.getElementById("botaoPendentes");
const botaoConcluidas = document.getElementById("botaoConcluidas");
const botaoLimparFiltros = document.getElementById("botaoLimparFiltros");

let tarefas = [];

function listarTarefas(lista = tarefas) {
  olListagemTarefas.innerHTML = "";

  lista.forEach((tarefa, indice) => {
    const li = document.createElement("li");

    const textoTarefa = document.createElement("span");
    textoTarefa.textContent = tarefa.descricao;

    if (tarefa.concluida) {
      textoTarefa.classList.add("checked");
    }

    const marcarTarefa = document.createElement("input");
    marcarTarefa.type = "checkbox";
    marcarTarefa.checked = tarefa.concluida;

    marcarTarefa.addEventListener("change", () => {
      tarefa.concluida = marcarTarefa.checked;
      textoTarefa.classList.toggle("checked", tarefa.concluida);
    });

    const botaoEditar = document.createElement("button");
    const imgEditar = document.createElement("img");
    imgEditar.src = "./imagens/editar.png";
    botaoEditar.appendChild(imgEditar);

    botaoEditar.addEventListener("click", () => {
      const tarefaAlterada = window.prompt(
        `Altere a tarefa: ${tarefa.descricao}`
      );
      if (tarefaAlterada !== null) {
        tarefa.descricao = tarefaAlterada;
        listarTarefas();
      }
    });

    const botaoRemover = document.createElement("button");
    const imgLixeira = document.createElement("img");
    imgLixeira.src = "./imagens/lixeira.png";
    botaoRemover.appendChild(imgLixeira);

    botaoRemover.addEventListener("click", () => {
      const indexGlobal = tarefas.indexOf(tarefa);
      if (indexGlobal !== -1) {
        tarefas.splice(indexGlobal, 1);
      }
      listarTarefas();
    });

    li.appendChild(marcarTarefa);
    li.appendChild(textoTarefa);
    li.appendChild(botaoEditar);
    li.appendChild(botaoRemover);
    olListagemTarefas.appendChild(li);
  });
}

botaoAdicionar.addEventListener("click", function () {
  const descricaoTarefa = inputEntradaTarefa.value;
  if (descricaoTarefa.length < 3) {
    alert("Digite pelo menos 3 caracteres para a tarefa!!!");
  } else {
    tarefas.push({ descricao: descricaoTarefa, concluida: false });
    listarTarefas();
    inputEntradaTarefa.value = "";
    inputEntradaTarefa.focus();
  }
});

botaoLimparFiltros.addEventListener("click", () => listarTarefas());

botaoPendentes.addEventListener("click", () => {
  const tarefasPendentes = tarefas.filter((tarefa) => !tarefa.concluida);
  listarTarefas(tarefasPendentes);
});

botaoConcluidas.addEventListener("click", () => {
  const tarefasConcluidas = tarefas.filter((tarefa) => tarefa.concluida);
  listarTarefas(tarefasConcluidas);
});
