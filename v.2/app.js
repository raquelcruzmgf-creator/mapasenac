const campoBusca = document.getElementById("campoBusca");
const listaAmbientes = document.getElementById("listaAmbientes");
const tituloResultados = document.getElementById("tituloResultados");
const instrucaoRota = document.getElementById("instrucaoRota");
const avisoBusca = document.getElementById("avisoBusca");

function normalizarTexto(texto) {
  return String(texto || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function limparDestaques() {
  document.querySelectorAll(".sala.ativo").forEach((el) => {
    el.classList.remove("ativo");
  });
}

function destacarNoMapa(ambiente) {
  limparDestaques();
  if (!ambiente) return;

  const salaEl = document.getElementById(ambiente.id);
  if (salaEl) {
    salaEl.classList.add("ativo");
    salaEl.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }

  instrucaoRota.innerHTML = `<strong>${ambiente.nome}</strong> (${ambiente.regiao}): ${ambiente.dica}`;
}

function mostrarAvisoNaoEncontrado(termoOriginal) {
  avisoBusca.innerHTML = `
    <div class="mensagem-nao-encontrado">
      <p>O texto digitado <strong>"${termoOriginal}"</strong> não faz parte das buscas desta unidade.</p>
      <button type="button" class="btn-limpar-busca" id="btnLimparBusca">Limpar busca</button>
    </div>
  `;

  document.getElementById("btnLimparBusca").addEventListener("click", () => {
    campoBusca.value = "";
    avisoBusca.innerHTML = "";
    limparDestaques();
    instrucaoRota.textContent =
      "Digite acima ou toque em um ambiente abaixo para destacar em verde onde ele fica.";
    renderizarLista(AMBIENTES);
    campoBusca.focus();
  });
}

function renderizarLista(lista) {
  tituloResultados.textContent = `Ambientes (${lista.length})`;
  listaAmbientes.innerHTML = "";

  if (lista.length === 0) {
    listaAmbientes.innerHTML = `<p class="vazio">Nenhum ambiente encontrado para essa busca.</p>`;
    return;
  }

  lista.forEach((amb) => {
    const card = document.createElement("div");
    card.className = "card-produto";
    card.innerHTML = `
      <div class="card-info">
        <h3>${amb.nome}</h3>
        <p>${amb.dica}</p>
        <span class="badge-corredor">${amb.categoria} • ${amb.regiao}</span>
      </div>
    `;

    card.addEventListener("click", () => {
      destacarNoMapa(amb);
    });

    listaAmbientes.appendChild(card);
  });
}

function filtrarAmbientes() {
  const termoOriginal = campoBusca.value.trim();
  const termo = normalizarTexto(termoOriginal);

  if (!termo) {
    avisoBusca.innerHTML = "";
    limparDestaques();
    instrucaoRota.textContent =
      "Digite acima ou toque em um ambiente abaixo para destacar em verde onde ele fica.";
    renderizarLista(AMBIENTES);
    return;
  }

  const filtrados = AMBIENTES.filter((amb) => {
    const campos = [
      amb.nome,
      amb.categoria,
      amb.regiao,
      amb.dica,
      ...(amb.palavrasChave || [])
    ]
      .map(normalizarTexto)
      .join(" ");

    return campos.includes(termo);
  });

  renderizarLista(filtrados);

  if (filtrados.length === 0) {
    limparDestaques();
    instrucaoRota.textContent = "Nenhum ambiente localizado para o termo pesquisado.";
    mostrarAvisoNaoEncontrado(termoOriginal);
  } else {
    avisoBusca.innerHTML = "";
    destacarNoMapa(filtrados[0]);
  }
}

document.querySelectorAll(".planta-senac .sala[id]").forEach((salaEl) => {
  salaEl.addEventListener("click", () => {
    const encontrado = AMBIENTES.find((a) => a.id === salaEl.id);
    if (encontrado) {
      destacarNoMapa(encontrado);
    }
  });
});

campoBusca.addEventListener("input", filtrarAmbientes);

if (typeof AMBIENTES !== "undefined" && Array.isArray(AMBIENTES)) {
  renderizarLista(AMBIENTES);
} else {
  listaAmbientes.innerHTML = `<p class="vazio">Erro ao carregar dados.js.</p>`;
}