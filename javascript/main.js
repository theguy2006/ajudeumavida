
document.addEventListener("DOMContentLoaded", () => {

    const campoPesquisa = document.getElementById("isearchInput");
    const cards = document.querySelectorAll(".card-ong");
    const container = document.querySelector(".container-ongs");

    if (!campoPesquisa || !cards.length || !container) {
        return;
    }

    // Cria mensagem para quando não houver resultados
    const mensagem = document.createElement("p");

    mensagem.textContent = "Nenhuma instituição encontrada.";
    mensagem.classList.add("mensagem-pesquisa");

    mensagem.style.display = "none";

    container.appendChild(mensagem);

    // Remove acentos e padroniza o texto
    function normalizarTexto(texto) {
        return texto
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();
    }

    // Executa a pesquisa
    function pesquisarInstituicoes() {

        const termo = normalizarTexto(campoPesquisa.value);

        let resultados = 0;

        cards.forEach(card => {

            const nome = card.querySelector("h3")?.textContent || "";
            const descricao = card.querySelector("p")?.textContent || "";

            const conteudo = normalizarTexto(nome + " " + descricao);

            if (conteudo.includes(termo)) {

                card.style.display = "";

                resultados++;

            } else {

                card.style.display = "none";

            }

        });

        // Exibe mensagem caso não encontre resultados
        mensagem.style.display = resultados === 0 ? "block" : "none";
    }

    // Pesquisa enquanto o usuário digita
    campoPesquisa.addEventListener("input", pesquisarInstituicoes);

});
