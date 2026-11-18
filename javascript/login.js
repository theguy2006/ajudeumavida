
import { supabase } from "./supabase.js";

const form = document.getElementById("login-form");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    mensagem.textContent = "Verificando seus dados...";

    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        mensagem.textContent = "E-mail ou senha incorretos.";
        return;
    }

    window.location.href = "perfil.html";

});
