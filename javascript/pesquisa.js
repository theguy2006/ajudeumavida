const instituicoes = [
  {
    id: "hospital-de-amor",
    nome: "Hospital de Amor",
    descricao: "Referência no tratamento oncológico e no cuidado humanizado.",
    imagem: "../imagens/hamor.jpg",
    link: "https://hospitaldeamor.com.br/"
  },
  {
    id: "casa-durval-paiva",
    nome: "Casa Durval Paiva",
    descricao: "Apoio a crianças e adolescentes em tratamento contra o câncer.",
    imagem: "../imagens/Captura de tela 2026-10-25 211155.png",
    link: "https://www.casadurvalpaiva.org.br/"
  },
  {
    id: "banco-de-alimentos",
    nome: "Banco de Alimentos",
    descricao: "Iniciativas de combate ao desperdício e à insegurança alimentar.",
    imagem: "../imagens/Captura de tela 2026-10-24 091302.png",
    link: "https://www.bancodealimentos.org.br/"
  },
  {
    id: "one-more-child",
    nome: "One More Child",
    descricao:
      "A One More Child é uma organização humanitária cristã que ajuda crianças vulneráveis e famílias em dificuldades, oferecendo alimentação, acolhimento, apoio a mães solteiras e proteção contra o tráfico humano.",
    imagem: "../imagens/Captura de tela 2026-10-25 171347.png",
    link: "https://onemorechild.org/"
  },
  {
    id: "food-for-the-hungry",
    nome: "Food for the Hungry",
    descricao:
      "Uma organização humanitária cristã que combate a pobreza e a fome mundial. A instituição apoia comunidades vulneráveis por meio de alimentos, água potável, saúde, educação e capacitação profissional.",
    imagem: "../imagens/Captura de tela 2026-10-25 173155.png",
    link: "https://fh.org/"
  },
  {
    id: "ample-harvest",
    nome: "AmpleHarvest",
    descricao:
      "O AmpleHarvest.org é uma iniciativa social que conecta hortas comunitárias e agricultores a bancos de alimentos, facilitando a doação de alimentos frescos excedentes para pessoas em situação de insegurança alimentar.",
    imagem: "../imagens/hample.png",
    link: "https://ampleharvest.org/"
  }
];

const campo = document.getElementById("pesquisa");
const lista = document.getElementById("lista-cards");
const original = document.getElementById("conteudo-original");
const semResultados = document.getElementById("sem-resultados");

function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function mostrar(itens) {
  lista.innerHTML = itens
    .map(
      (item) => `
      <article class="card-ong" data-id="${item.id}">
        <img src="${item.imagem}" alt="${item.nome}">
        <div class="conteudo-card">
          <h3>${item.nome}</h3>
          <p>${item.descricao}</p>
          <a href="${item.link}" target="_blank" rel="noopener noreferrer">
            Conheça a instituição
          </a>
        </div>
      </article>`
    )
    .join("");
}

campo.addEventListener("input", () => {
  const busca = normalizar(campo.value);

  // Campo vazio: volta para a página normal
  if (busca === "") {
    original.hidden = false;
    lista.hidden = true;
    semResultados.hidden = true;
    return;
  }

  const resultado = instituicoes.filter((item) =>
    normalizar(item.nome).includes(busca)
  );

  mostrar(resultado);
  original.hidden = true;
  lista.hidden = false;
  semResultados.hidden = resultado.length > 0;
});