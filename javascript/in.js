const campo = document.getElementById("pesquisa");
const cards = document.querySelectorAll(".card-ong");
const container = document.querySelector(".container-ongs");

// Mensagem de "nenhum resultado"
const semResultados = document.createElement("p");
semResultados.textContent = "Nenhuma instituição encontrada.";
semResultados.style.display = "none";
semResultados.style.textAlign = "center";
semResultados.style.fontWeight = "bold";
semResultados.style.padding = "20px";
container.after(semResultados);

function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

campo.addEventListener("input", () => {
  const busca = normalizar(campo.value);
  let encontrados = 0;

  cards.forEach((card) => {
    const nome = normalizar(card.querySelector("h3").textContent);
    const combina = nome.includes(busca);

    card.style.display = combina ? "" : "none";
    if (combina) encontrados++;
  });

  semResultados.style.display = encontrados === 0 ? "block" : "none";
});