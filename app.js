// Captura parâmetros da URL de forma segura (ex: ?origem=entrada)
const params = new URLSearchParams(window.location.search);
const origemParam = params.get("origem");
const origemAtual = typeof ORIGENS !== "undefined" && ORIGENS[origemParam] ? origemParam : "entrada";

// Elementos da tela
const campoBusca = document.getElementById("campo-busca");
const btnProcurar = document.getElementById("btn-procurar");
const btnLimpar = document.getElementById("btn-limpar");
const mensagemBusca = document.getElementById("mensagem-busca");
const textoOrigem = document.getElementById("texto-origem");
const respostaAvatar = document.getElementById("resposta-avatar");

const painelTrilha = document.getElementById("painel-trilha");
const trilhaAndar = document.getElementById("trilha-andar");
const trilhaTitulo = document.getElementById("trilha-titulo");
const trilhaDirecionamento = document.getElementById("trilha-direcionamento");
const trilhaResumo = document.getElementById("trilha-resumo");
const passosLista = document.getElementById("passos-lista");
const linhaPreenchida = document.getElementById("linha-preenchida");
const avatarViajante = document.getElementById("avatar-viajante");
const btnRepetir = document.getElementById("btn-repetir");

const DURACAO_MS = 5000; // 5 segundos para um movimento bem devagar

const AVATARES_VISUAIS = {
  pacman: {
    nome: "Pac-Man",
    emojiAviso: "🟡",
    svg: `
      <svg class="avatar-ilustracao" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="28" fill="#ffd400" stroke="#b88600" stroke-width="2.5" />
        <polygon points="32,32 59,15 59,49" fill="#06213e" />
        <circle cx="35" cy="17" r="4" fill="#111827" />
        <circle cx="36.2" cy="15.8" r="1.3" fill="#ffffff" />
      </svg>
    `
  },
  tartaruga: {
    nome: "Tartaruga",
    emojiAviso: "🐢",
    svg: `
      <svg class="avatar-ilustracao" viewBox="0 0 64 64" aria-hidden="true">
        <ellipse cx="48" cy="36" rx="9" ry="7" fill="#52b788" stroke="#1b4332" stroke-width="2" />
        <circle cx="50.5" cy="34" r="2" fill="#111827" />
        <rect x="16" y="42" width="7" height="9" rx="3" fill="#40916c" stroke="#1b4332" stroke-width="2" />
        <rect x="34" y="42" width="7" height="9" rx="3" fill="#40916c" stroke="#1b4332" stroke-width="2" />
        <path d="M12 38 C12 21, 44 21, 44 38 Z" fill="#2d6a4f" stroke="#1b4332" stroke-width="2.5" />
        <path d="M21 26 L28 38 M35 26 L28 38" stroke="#95d5b2" stroke-width="2" />
      </svg>
    `
  },
  foguete: {
    nome: "Foguete",
    emojiAviso: "🚀",
    svg: `
      <svg class="avatar-ilustracao" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M16 44 Q10 52 14 56 Q20 55 23 48 Z" fill="#ff7b00" />
        <path d="M18 44 Q14 49 16 52 Q20 51 22 47 Z" fill="#ffd166" />
        <path d="M20 42 L13 46 L18 33 Z" fill="#e63946" stroke="#1d3557" stroke-width="2" stroke-linejoin="round" />
        <path d="M34 48 L38 55 L45 45 Z" fill="#e63946" stroke="#1d3557" stroke-width="2" stroke-linejoin="round" />
        <path d="M18 42 C24 22, 42 12, 52 12 C52 22, 42 40, 22 46 Z" fill="#f1faee" stroke="#1d3557" stroke-width="2.5" stroke-linejoin="round" />
        <circle cx="38" cy="26" r="5.5" fill="#4cc9f0" stroke="#1d3557" stroke-width="2" />
      </svg>
    `
  }
};

let avatarAtualKey = "pacman";
let ambienteAtual = null;
let temporizadoresPassos = [];

if (typeof ORIGENS !== "undefined" && ORIGENS[origemAtual]) {
  textoOrigem.textContent = `Ponto de partida identificado: ${ORIGENS[origemAtual]}`;
}

function atualizarVisualAvatar() {
  const info = AVATARES_VISUAIS[avatarAtualKey] || AVATARES_VISUAIS.pacman;
  avatarViajante.innerHTML = info.svg;
}

function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// 1. Troca de avatar com resposta imediata
document.getElementById("grupo-avatares").addEventListener("click", (e) => {
  const btn = e.target.closest(".opcao-avatar");
  if (!btn) return;

  document.querySelectorAll(".opcao-avatar").forEach((b) => b.classList.remove("ativo"));
  btn.classList.add("ativo");

  avatarAtualKey = btn.dataset.avatar;
  const info = AVATARES_VISUAIS[avatarAtualKey] || AVATARES_VISUAIS.pacman;

  atualizarVisualAvatar();

  respostaAvatar.innerHTML = `${info.emojiAviso} <strong>${info.nome}</strong> escolhido! ${
    ambienteAtual
      ? `Mostrando o trajeto até <strong>${ambienteAtual.nome}</strong>.`
      : 'Digite o nome da sala abaixo e clique em <strong>Procurar</strong>.'
  }`;

  if (ambienteAtual) {
    animarTrajeto(ambienteAtual);
  }
});

// 2. Executa a busca SOMENTE ao clicar em "Procurar" ou apertar Enter
function executarBusca() {
  if (typeof AMBIENTES === "undefined") return;

  const termo = normalizar(campoBusca.value.trim());

  mensagemBusca.textContent = "";
  mensagemBusca.classList.add("oculto");

  if (!termo) {
    ambienteAtual = null;
    painelTrilha.classList.add("oculto");
    mensagemBusca.textContent = "Digite o nome ou número da sala antes de clicar em Procurar.";
    mensagemBusca.classList.remove("oculto");
    campoBusca.focus();
    return;
  }

  const encontrado = AMBIENTES.find((amb) => {
    const textoBase = normalizar(
      `${amb.nome} ${amb.categoria} ${amb.direcionamento || ""} ${amb.referencia || ""} ${(amb.palavrasChave || []).join(" ")}`
    );
    return textoBase.includes(termo);
  });

  if (encontrado) {
    ambienteAtual = encontrado;
    animarTrajeto(encontrado);
    painelTrilha.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } else {
    ambienteAtual = null;
    painelTrilha.classList.add("oculto");
    mensagemBusca.textContent = "Ambiente não encontrado. Confira o nome ou procure a Recepção na entrada.";
    mensagemBusca.classList.remove("oculto");
  }
}

function animarTrajeto(amb) {
  temporizadoresPassos.forEach((id) => clearTimeout(id));
  temporizadoresPassos = [];

  painelTrilha.classList.remove("oculto");
  trilhaAndar.textContent = amb.andar;
  trilhaTitulo.textContent = `Rota até: ${amb.nome}`;
  trilhaDirecionamento.textContent = `🧭 ${amb.direcionamento || amb.referencia}`;
  trilhaResumo.textContent = `Referência: ${amb.referencia}`;
  atualizarVisualAvatar();

  const passos = (amb.rotas && (amb.rotas[origemAtual] || amb.rotas.entrada)) || [
    "Início: Entrada Principal",
    amb.direcionamento || amb.referencia,
    `Chegada: ${amb.nome}`
  ];

  passosLista.innerHTML = "";
  passos.forEach((textoPasso, index) => {
    const li = document.createElement("li");
    li.textContent = `${index + 1}. ${textoPasso}`;
    passosLista.appendChild(li);
  });

  // Reinicia posição do avatar na barra
  linhaPreenchida.style.transition = "none";
  avatarViajante.style.transition = "none";
  linhaPreenchida.style.width = "0%";
  avatarViajante.style.left = "0%";

  // Dispara movimento suave na tela (5 segundos)
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      linhaPreenchida.style.transition = `width ${DURACAO_MS}ms ease-in-out`;
      avatarViajante.style.transition = `left ${DURACAO_MS}ms ease-in-out`;
      linhaPreenchida.style.width = "100%";
      avatarViajante.style.left = "100%";
    });
  });

  // Acende cada etapa conforme o avatar avança
  const itens = passosLista.querySelectorAll("li");
  const intervalo = DURACAO_MS / itens.length;
  itens.forEach((item, idx) => {
    const timer = setTimeout(() => {
      item.classList.add("alcancado");
    }, idx * intervalo);
    temporizadoresPassos.push(timer);
  });
}

// Eventos
btnProcurar.addEventListener("click", executarBusca);

campoBusca.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    executarBusca();
  }
});

campoBusca.addEventListener("input", () => {
  if (!campoBusca.value.trim()) {
    ambienteAtual = null;
    painelTrilha.classList.add("oculto");
    mensagemBusca.classList.add("oculto");
  }
});

btnLimpar.addEventListener("click", () => {
  campoBusca.value = "";
  ambienteAtual = null;
  painelTrilha.classList.add("oculto");
  mensagemBusca.classList.add("oculto");
  campoBusca.focus();
});

btnRepetir.addEventListener("click", () => {
  if (ambienteAtual) animarTrajeto(ambienteAtual);
});

// Inicialização
atualizarVisualAvatar();