const AMBIENTES = [
  {
    id: "sala-lab-112",
    nome: "Lab 112",
    categoria: "Laboratório",
    regiao: "Bloco Superior — Esquerda",
    dica: "No fundo do corredor principal, primeira sala à esquerda.",
    palavrasChave: ["112", "lab 112", "laboratorio 112", "laboratório 112", "informatica", "informática", "computador", "pc"]
  },
  {
    id: "sala-lab-111",
    nome: "Lab 111",
    categoria: "Laboratório",
    regiao: "Bloco Superior",
    dica: "No fundo do corredor principal, entre o Lab 112 e o Lab 110.",
    palavrasChave: ["111", "lab 111", "laboratorio 111", "laboratório 111", "informatica", "informática", "computador"]
  },
  {
    id: "sala-lab-110",
    nome: "Lab 110",
    categoria: "Laboratório",
    regiao: "Bloco Superior",
    dica: "No fundo do corredor principal, entre o Lab 111 e o Lab 109.",
    palavrasChave: ["110", "lab 110", "laboratorio 110", "laboratório 110", "informatica", "informática", "computador"]
  },
  {
    id: "sala-lab-109",
    nome: "Lab 109",
    categoria: "Laboratório",
    regiao: "Bloco Superior",
    dica: "No fundo do corredor principal, entre o Lab 110 e o Lab 108.",
    palavrasChave: ["109", "lab 109", "laboratorio 109", "laboratório 109", "informatica", "informática", "computador"]
  },
  {
    id: "sala-lab-108",
    nome: "Lab 108",
    categoria: "Laboratório",
    regiao: "Bloco Superior — Direita",
    dica: "No fundo do corredor principal, última sala à direita.",
    palavrasChave: ["108", "lab 108", "laboratorio 108", "laboratório 108", "informatica", "informática", "computador"]
  },
  {
    id: "sala-cantina",
    nome: "Cantina",
    categoria: "Alimentação",
    regiao: "Ala Esquerda",
    dica: "No corredor principal à esquerda, logo acima dos banheiros.",
    palavrasChave: ["cantina", "lanche", "lanchonete", "comida", "comer", "cafe", "café", "suco", "salgado", "almoco", "almoço", "fome"]
  },
  {
    id: "sala-banheiro-m",
    nome: "Banheiro Masculino",
    categoria: "Sanitário",
    regiao: "Ala Esquerda",
    dica: "Na ala esquerda, entre a Cantina e o Banheiro Feminino.",
    palavrasChave: ["banheiro", "banheiro masculino", "wc", "sanitario", "sanitário", "toalete", "homem", "masculino", "mictorio"]
  },
  {
    id: "sala-banheiro-f",
    nome: "Banheiro Feminino",
    categoria: "Sanitário",
    regiao: "Ala Esquerda",
    dica: "Na ala esquerda, logo abaixo do Banheiro Masculino.",
    palavrasChave: ["banheiro", "banheiro feminino", "wc", "sanitario", "sanitário", "toalete", "mulher", "feminino"]
  },
  {
    id: "sala-bebedouro-esq",
    nome: "Bebedouro (Ala Esquerda)",
    categoria: "Utilidade",
    regiao: "Ala Esquerda",
    dica: "No corredor da ala esquerda, entre o Banheiro Feminino e a Escola Interativa / Lab 113.",
    palavrasChave: ["bebedouro", "agua", "água", "beber agua", "sede", "garrafa", "hidratar", "esquerda", "banheiro"]
  },
  {
    id: "sala-lab-114",
    nome: "Lab 114",
    categoria: "Laboratório",
    regiao: "Ala Esquerda",
    dica: "Na ala esquerda, ao lado da Escola Interativa / Lab 113.",
    palavrasChave: ["114", "lab 114", "laboratorio 114", "laboratório 114", "informatica", "informática", "aula"]
  },
  {
    id: "sala-escola-interativa",
    nome: "Escola Interativa / Lab 113",
    categoria: "Laboratório / Sala Especial",
    regiao: "Ala Esquerda",
    dica: "Na ala esquerda, ao lado do Lab 114 e de frente para o corredor.",
    palavrasChave: ["113", "lab 113", "laboratorio 113", "laboratório 113", "escola interativa", "interativa", "escola", "projeto", "tecnologia", "inovacao", "inovação"]
  },
  {
    id: "sala-115",
    nome: "Sala 115",
    categoria: "Sala de Aula",
    regiao: "Ala Esquerda",
    dica: "Na ala esquerda, abaixo do Lab 114 e da Escola Interativa / Lab 113.",
    palavrasChave: ["115", "sala 115", "aula", "turma", "esquerda"]
  },
  {
    id: "sala-106",
    nome: "Sala 106",
    categoria: "Sala de Aula",
    regiao: "Ala Central",
    dica: "No bloco central, ao lado da Sala da Costura / Sala 107 e acima do Bebedouro.",
    palavrasChave: ["106", "sala 106", "aula", "turma", "curso"]
  },
  {
    id: "sala-costura",
    nome: "Sala da Costura / Sala 107",
    categoria: "Laboratório / Oficina",
    regiao: "Ala Central",
    dica: "No bloco central, ao lado da Sala 106.",
    palavrasChave: ["107", "sala 107", "costura", "sala da costura", "corte e costura", "moda", "maquina", "máquina", "atelier", "atelie", "ateliê", "roupa"]
  },
  {
    id: "sala-bebedouro",
    nome: "Bebedouro (Ala Central)",
    categoria: "Utilidade",
    regiao: "Corredor Central",
    dica: "No corredor central, logo abaixo da Sala 106 e ao lado da Sala dos Professores.",
    palavrasChave: ["bebedouro", "agua", "água", "beber agua", "sede", "garrafa", "hidratar", "centro"]
  },
  {
    id: "sala-professores",
    nome: "Sala dos Professores",
    categoria: "Docentes",
    regiao: "Ala Central",
    dica: "No corredor central, ao lado do Bebedouro e da Sala de Massagem.",
    palavrasChave: ["professores", "professor", "professora", "docente", "docentes", "instrutor", "instrutores", "sala dos professores"]
  },
  {
    id: "sala-massagem",
    nome: "Sala de Massagem",
    categoria: "Saúde e Bem-Estar",
    regiao: "Ala Central",
    dica: "Entre a Sala dos Professores e o Salão de Beleza.",
    palavrasChave: ["massagem", "massoterapia", "estetica", "estética", "bem estar", "bem-estar", "saude", "saúde", "relaxamento"]
  },
  {
    id: "sala-salao-beleza",
    nome: "Salão de Beleza",
    categoria: "Beleza e Estética",
    regiao: "Ala Central",
    dica: "Ao lado da Sala de Massagem.",
    palavrasChave: ["salao", "salão", "beleza", "salao de beleza", "salão de beleza", "cabelo", "cabeleireiro", "manicure", "maquiagem", "barbearia"]
  },
  {
    id: "sala-salao-beleza-2",
    nome: "Salão de Beleza (Anexo)",
    categoria: "Beleza e Estética",
    regiao: "Ala Central",
    dica: "Logo abaixo do Salão de Beleza principal, próximo à Biblioteca.",
    palavrasChave: ["salao", "salão", "beleza", "anexo", "cabelo", "estetica", "estética", "manicure"]
  },
  {
    id: "sala-101",
    nome: "Sala 101",
    categoria: "Sala de Aula",
    regiao: "Ala Central",
    dica: "No bloco central, logo acima da Secretaria e da Gerência.",
    palavrasChave: ["101", "sala 101", "aula", "turma", "centro"]
  },
  {
    id: "sala-secretaria",
    nome: "Secretaria",
    categoria: "Atendimento",
    regiao: "Bloco Administrativo",
    dica: "Abaixo da Sala 101, ao lado da Gerência e acima da Recepção.",
    palavrasChave: ["secretaria", "matricula", "matrícula", "documentos", "declaracao", "declaração", "certificado", "atendimento", "aluno"]
  },
  {
    id: "sala-gerencia",
    nome: "Gerência",
    categoria: "Administrativo",
    regiao: "Bloco Administrativo",
    dica: "Abaixo da Sala 101, ao lado da Secretaria e acima da Supervisão.",
    palavrasChave: ["gerencia", "gerência", "gerente", "direcao", "direção", "administracao", "administração", "gestao", "gestão"]
  },
  {
    id: "sala-recepcao",
    nome: "Recepção",
    categoria: "Atendimento",
    regiao: "Entrada — Bloco Administrativo",
    dica: "Logo na entrada principal, abaixo da Secretaria e ao lado da Supervisão.",
    palavrasChave: ["recepcao", "recepção", "entrada", "informacao", "informação", "informacoes", "informações", "portaria", "atendimento"]
  },
  {
    id: "sala-supervisao",
    nome: "Supervisão",
    categoria: "Pedagógico",
    regiao: "Entrada — Bloco Administrativo",
    dica: "Abaixo da Gerência e ao lado da Recepção.",
    palavrasChave: ["supervisao", "supervisão", "supervisor", "supervisora", "coordenacao", "coordenação", "pedagogia", "pedagogico", "pedagógico"]
  },
  {
    id: "sala-biblioteca",
    nome: "Biblioteca / Auditório",
    categoria: "Estudo, Acervo e Eventos",
    regiao: "Ala Direita",
    dica: "Seguindo pelo corredor principal até a direita, no salão grande da Biblioteca e Auditório.",
    palavrasChave: ["biblioteca", "auditorio", "auditório", "palestra", "evento", "livro", "livros", "leitura", "estudar", "estudo", "acervo", "pesquisa", "emprestimo", "empréstimo"]
  }
];