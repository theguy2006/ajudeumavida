
import { supabase } from "./supabase.js";

const form = document.getElementById("nova-senha-form");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const senha = document.getElementById("senha").value;
    const confirmar = document.getElementById("confirmar").value;

    if (senha !== confirmar) {
        mensagem.textContent = "As senhas não coincidem.";
        return;
    }

    if (senha.length < 8) {
        mensagem.textContent = "Use pelo menos 8 caracteres.";
        return;
    }

    mensagem.textContent = "Atualizando senha...";

    const { data: { session } } =
        await supabase.auth.getSession();

    if (!session) {
        mensagem.textContent =
            "Link inválido ou expirado. Solicite uma nova recuperação.";
        return;
    }

    const { error } = await supabase.auth.updateUser({
        password: senha
    });

    if (error) {
        mensagem.textContent = "Erro: " + error.message;
        return;
    }

    mensagem.textContent = "Senha alterada com sucesso!";

    form.reset();

    setTimeout(() => {
        window.location.href = "login.html";
    }, 2000);

});
