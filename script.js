const inputEntradaTarefa = document.getElementById("entradaTarefa");
const botaoAdicionar = document.getElementById("botaoAdicionar");
const olListagemTarefas = document.getElementById("listagemTarefas");
const botaoPendentes = document.getElementById("botaoPendentes");
const botaoConcluidas = document.getElementById("botaoConcluidas");
const botaoLimparFiltros = document.getElementById("botaoLimparFiltros");

let tarefas = [];

function listarTarefas(lista = tarefas) {
  olListagemTarefas.innerHTML = "";

  lista.forEach((tarefa) => {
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
      const indiceRemover = tarefas.indexOf(tarefa);
      if (indiceRemover !== -1) {
        tarefas.splice(indiceRemover, 1);
      }
      listarTarefas();
    });

    const setaSubir = document.createElement("button");
    const imgSetaSubir = document.createElement("img");
    imgSetaSubir.src = "./imagens/subir.png";
    setaSubir.appendChild(imgSetaSubir);

    setaSubir.addEventListener("click", () => {
      const indiceSubir = tarefas.indexOf(tarefa);
      if (indiceSubir > 0 && tarefas.length > 1) {
        [tarefas[indiceSubir - 1], tarefas[indiceSubir]] = [
          tarefas[indiceSubir],
          tarefas[indiceSubir - 1],
        ];
        listarTarefas();
      } else {
        alert("Não tem como subir essa tarefa!!!");
      }
    });

    const setaDescer = document.createElement("button");
    const imgSetaDescer = document.createElement("img");
    imgSetaDescer.src = "./imagens/descer.png";
    setaDescer.appendChild(imgSetaDescer);

    setaDescer.addEventListener("click", () => {
      const indiceDescer = tarefas.indexOf(tarefa);
      if (indiceDescer === tarefas.length - 1) {
        alert("Não tem como descer essa tarefa!!!");
      } else {
        [tarefas[indiceDescer], tarefas[indiceDescer + 1]] = [
          tarefas[indiceDescer + 1],
          tarefas[indiceDescer],
        ];
        listarTarefas();
      }
    });

    li.appendChild(marcarTarefa);
    li.appendChild(textoTarefa);
    li.appendChild(botaoEditar);
    li.appendChild(botaoRemover);
    li.appendChild(setaSubir);
    li.appendChild(setaDescer);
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
