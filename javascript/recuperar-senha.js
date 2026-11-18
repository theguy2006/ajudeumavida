
import { supabase } from "./supabase.js";

const form = document.getElementById("recuperar-form");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    mensagem.textContent = "Enviando solicitação...";

    const { error } = await supabase.auth.resetPasswordForEmail(email, {

        redirectTo:
            `${window.location.origin}/atualizar-senha.html`

    });

    if (error) {
        mensagem.textContent = "Não foi possível enviar a solicitação.";
        return;
    }

    mensagem.textContent =
        "Se houver uma conta associada a esse e-mail, você receberá as instruções.";

});
