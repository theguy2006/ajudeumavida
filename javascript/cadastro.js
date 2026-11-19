
import { supabase } from "./supabase.js";

console.log("JavaScript de cadastro carregado!");

const form = document.getElementById("cadastro-form");
const mensagem = document.getElementById("mensagem");

if (!form) {
    console.error("Formulário não encontrado!");
}

form?.addEventListener("submit", async (event) => {

    event.preventDefault();

    console.log("Formulário enviado!");

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmar = document.getElementById("confirmar-senha").value;

    if (senha !== confirmar) {
        mensagem.textContent = "As senhas não coincidem!";
        return;
    }

    mensagem.textContent = "Criando conta...";

    const { data, error } = await supabase.auth.signUp({

        email: email,
        password: senha,

        options: {
            data: {
                full_name: nome
            },

            emailRedirectTo: `${window.location.origin}/htmls/login.html`
        }

    });

    if (error) {
        mensagem.textContent = error.message;
        console.error(error);
        return;
    }

    mensagem.textContent =
        "Conta criada! Verifique seu e-mail.";

    console.log("Usuário cadastrado:", data.user);

    form.reset();

});
