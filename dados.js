// Pontos de origem possíveis via QR Code (?origem=entrada ou ?origem=cantina)
const ORIGENS = {
  entrada: "Entrada Principal",
  cantina: "Corredor da Cantina"
};

// Lista segura de ambientes públicos (sem setores administrativos restritos)
const AMBIENTES = [
  {
    id: "lab-112",
    nome: "Lab 112",
    categoria: "Laboratório de Informática",
    andar: "Térreo",
    direcionamento: "Siga em frente pelo corredor principal até o fundo e vire à esquerda.",
    referencia: "No fundo do corredor principal, à esquerda.",
    palavrasChave: ["112", "laboratorio", "informatica", "computador"],
    rotas: {
      entrada: [
        "Início: Entrada Principal",
        "Siga reto pelo corredor principal",
        "Passe pela área da Cantina",
        "Chegada: Lab 112 (última sala à esquerda)"
      ],
      cantina: [
        "Início: Corredor da Cantina",
        "Siga em direção ao fundo do corredor",
        "Chegada: Lab 112 (à esquerda)"
      ]
    }
  },
  {
    id: "lab-111",
    nome: "Lab 111",
    categoria: "Laboratório de Informática",
    andar: "Térreo",
    direcionamento: "Siga pelo corredor principal até o fundo; fica ao lado do Lab 112.",
    referencia: "No fundo do corredor principal, ao lado do Lab 112.",
    palavrasChave: ["111", "laboratorio", "informatica"],
    rotas: {
      entrada: [
        "Início: Entrada Principal",
        "Siga reto pelo corredor principal",
        "Vire à esquerda no corredor dos laboratórios",
        "Chegada: Lab 111"
      ],
      cantina: [
        "Início: Corredor da Cantina",
        "Siga até o corredor do fundo",
        "Chegada: Lab 111"
      ]
    }
  },
  {
    id: "lab-110",
    nome: "Lab 110",
    categoria: "Laboratório de Informática",
    andar: "Térreo",
    direcionamento: "Siga pelo corredor principal até o fundo; fica na parte central.",
    referencia: "Corredor do fundo, parte central.",
    palavrasChave: ["110", "laboratorio", "informatica"],
    rotas: {
      entrada: [
        "Início: Entrada Principal",
        "Siga pelo corredor principal até o fundo",
        "Chegada: Lab 110 (no centro)"
      ],
      cantina: [
        "Início: Corredor da Cantina",
        "Siga até o corredor do fundo e vire à direita",
        "Chegada: Lab 110"
      ]
    }
  },
  {
    id: "lab-109",
    nome: "Lab 109",
    categoria: "Laboratório de Informática",
    andar: "Térreo",
    direcionamento: "Siga pelo corredor principal até o fundo e vire à direita.",
    referencia: "Corredor do fundo, entre o Lab 110 e o Lab 108.",
    palavrasChave: ["109", "laboratorio", "informatica"],
    rotas: {
      entrada: [
        "Início: Entrada Principal",
        "Siga pelo corredor principal até o fundo",
        "Vire à direita no corredor dos laboratórios",
        "Chegada: Lab 109"
      ],
      cantina: [
        "Início: Corredor da Cantina",
        "Siga até o fundo e vire à direita",
        "Chegada: Lab 109"
      ]
    }
  },
  {
    id: "lab-108",
    nome: "Lab 108",
    categoria: "Laboratório de Informática",
    andar: "Térreo",
    direcionamento: "Siga pelo corredor principal até o fundo e vá até a extremidade direita.",
    referencia: "No fundo do corredor, à direita.",
    palavrasChave: ["108", "laboratorio", "informatica"],
    rotas: {
      entrada: [
        "Início: Entrada Principal",
        "Siga pelo corredor principal até o fundo",
        "Siga até o final do corredor à direita",
        "Chegada: Lab 108"
      ],
      cantina: [
        "Início: Corredor da Cantina",
        "Siga até o corredor do fundo à direita",
        "Chegada: Lab 108"
      ]
    }
  },
  {
    id: "sala-101",
    nome: "Sala 101",
    categoria: "Sala de Aula",
    andar: "Térreo",
    direcionamento: "Logo após a Recepção e Secretaria, no corredor principal.",
    referencia: "Próxima à Secretaria, no início do corredor principal.",
    palavrasChave: ["101", "sala de aula"],
    rotas: {
      entrada: [
        "Início: Entrada Principal",
        "Passe pela Recepção e Secretaria",
        "Chegada: Sala 101"
      ],
      cantina: [
        "Início: Corredor da Cantina",
        "Siga em direção à Recepção",
        "Chegada: Sala 101"
      ]
    }
  },
  {
    id: "sala-106",
    nome: "Sala 106",
    categoria: "Sala de Aula",
    andar: "Térreo",
    direcionamento: "Siga pelo corredor principal, passe pela Sala 101 e entre no corredor central.",
    referencia: "Corredor central, em frente à área de convivência.",
    palavrasChave: ["106", "sala de aula"],
    rotas: {
      entrada: [
        "Início: Entrada Principal",
        "Siga pelo corredor principal",
        "Passe pela Sala 101",
        "Chegada: Sala 106"
      ],
      cantina: [
        "Início: Corredor da Cantina",
        "Atravesse para o corredor central",
        "Chegada: Sala 106"
      ]
    }
  },
  {
    id: "sala-107",
    nome: "Sala da Costura / Sala 107",
    categoria: "Laboratório de Moda e Costura",
    andar: "Térreo",
    direcionamento: "Siga pelo corredor principal até o corredor central, logo após a Sala 106.",
    referencia: "Ao lado da Sala 106, no corredor central.",
    palavrasChave: ["107", "costura", "moda"],
    rotas: {
      entrada: [
        "Início: Entrada Principal",
        "Siga pelo corredor principal",
        "Continue após a Sala 106",
        "Chegada: Sala da Costura (107)"
      ],
      cantina: [
        "Início: Corredor da Cantina",
        "Siga para o corredor central à direita",
        "Chegada: Sala da Costura (107)"
      ]
    }
  },
  {
    id: "lab-113",
    nome: "Escola Interativa / Lab 113",
    categoria: "Laboratório Interativo",
    andar: "Térreo",
    direcionamento: "Entre no corredor à esquerda após a entrada, antes dos banheiros.",
    referencia: "Corredor esquerdo, ao lado do Lab 114.",
    palavrasChave: ["113", "escola interativa", "laboratorio"],
    rotas: {
      entrada: [
        "Início: Entrada Principal",
        "Vire à esquerda no primeiro corredor",
        "Passe pela Sala 115",
        "Chegada: Escola Interativa / Lab 113"
      ],
      cantina: [
        "Início: Corredor da Cantina",
        "Siga em direção à entrada passando pelos banheiros",
        "Chegada: Escola Interativa / Lab 113"
      ]
    }
  },
  {
    id: "lab-114",
    nome: "Lab 114",
    categoria: "Laboratório",
    andar: "Térreo",
    direcionamento: "Corredor à esquerda da entrada, ao lado do Lab 113.",
    referencia: "Corredor esquerdo, próximo ao bebedouro.",
    palavrasChave: ["114", "laboratorio"],
    rotas: {
      entrada: [
        "Início: Entrada Principal",
        "Siga pelo corredor à esquerda",
        "Passe pela Sala 115",
        "Chegada: Lab 114"
      ],
      cantina: [
        "Início: Corredor da Cantina",
        "Siga passando pelos banheiros",
        "Chegada: Lab 114"
      ]
    }
  },
  {
    id: "sala-115",
    nome: "Sala 115",
    categoria: "Sala de Aula",
    andar: "Térreo",
    direcionamento: "Primeira sala no corredor à esquerda logo após a Entrada Principal.",
    referencia: "Corredor esquerdo, próxima à entrada.",
    palavrasChave: ["115", "sala de aula"],
    rotas: {
      entrada: [
        "Início: Entrada Principal",
        "Vire à esquerda no corredor lateral",
        "Chegada: Sala 115"
      ],
      cantina: [
        "Início: Corredor da Cantina",
        "Siga até o início do corredor esquerdo",
        "Chegada: Sala 115"
      ]
    }
  },
  {
    id: "biblioteca",
    nome: "Biblioteca / Auditório",
    categoria: "Espaço de Estudo e Eventos",
    andar: "Térreo",
    direcionamento: "Logo após a Entrada Principal, vire à direita.",
    referencia: "Logo à direita após a Entrada Principal.",
    palavrasChave: ["biblioteca", "auditorio", "livros", "estudo"],
    rotas: {
      entrada: [
        "Início: Entrada Principal",
        "Vire imediatamente à direita",
        "Chegada: Biblioteca / Auditório"
      ],
      cantina: [
        "Início: Corredor da Cantina",
        "Volte em direção à Entrada Principal",
        "Chegada: Biblioteca / Auditório (à esquerda)"
      ]
    }
  },
  {
    id: "cantina",
    nome: "Cantina",
    categoria: "Alimentação e Convivência",
    andar: "Térreo",
    direcionamento: "Siga pelo corredor à esquerda, passando pelos banheiros.",
    referencia: "Corredor esquerdo, próximo aos banheiros.",
    palavrasChave: ["cantina", "lanche", "comida", "cafe"],
    rotas: {
      entrada: [
        "Início: Entrada Principal",
        "Siga pelo corredor à esquerda",
        "Passe pelos banheiros",
        "Chegada: Cantina"
      ],
      cantina: [
        "Você já está na área da Cantina!"
      ]
    }
  }
];