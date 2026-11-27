
import { supabase } from "./supabase.js";

const titulo = document.getElementById("titulo");
const mensagem = document.getElementById("mensagem");
const linkLogin = document.getElementById("link-login");

async function verificarEmail() {

    try {
        // O Supabase processa o token da URL e confirma a conta.
        const { data, error } = await supabase.auth.getSession();

        if (error) {
            throw error;
        }

        if (data.session?.user?.email_confirmed_at) {

            titulo.textContent = "E-mail confirmado!";

            mensagem.textContent =
                "Sua conta no Ajudeuavida foi verificada com sucesso. Agora você pode acessar sua conta.";

            linkLogin.style.display = "inline-block";

        } else {

            titulo.textContent = "Não foi possível confirmar.";

            mensagem.textContent =
                "O link pode ter expirado ou ser inválido. Tente solicitar um novo e-mail de confirmação.";

            linkLogin.style.display = "inline-block";
        }

    } catch (error) {

        console.error("Erro na verificação:", error);

        titulo.textContent = "Erro na verificação";

        mensagem.textContent =
            "Não foi possível verificar seu e-mail. Tente novamente.";

        linkLogin.style.display = "inline-block";
    }
}

verificarEmail();
