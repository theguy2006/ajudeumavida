
function iniciaModal(modalid) {

    const modal = document.getElementById(modalid);

    // Se a página não tiver esse modal, encerra a função
    if (!modal) {
        return;
    }

    // Configura o fechamento
    modal.addEventListener("click", (evento) => {

        if (
            evento.target.id === modalid ||
            evento.target.closest(".clo")
        ) {

            modal.classList.remove("mostrar");

            localStorage.setItem("modalFechado", modalid);

        }

    });

    // Abre automaticamente apenas se ainda não foi fechado
    if (localStorage.getItem("modalFechado") !== modalid) {

        modal.classList.add("mostrar");

    }

}


// Função para abrir o modal manualmente
function abrirModal(modalid) {

    const modal = document.getElementById(modalid);

    if (modal) {
        modal.classList.add("mostrar");
    }

}


// Inicializa o modal de boas-vindas
iniciaModal("modallixo");


// Permite abrir o modal clicando no logo
const logo = document.querySelector(".logo");

if (logo) {

    logo.addEventListener("click", () => {

        abrirModal("modallixo");

    });

}
