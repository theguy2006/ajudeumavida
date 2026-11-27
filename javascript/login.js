
import { supabase } from "./supabase.js";

const formulario = document.getElementById("login-form");
const mensagem = document.getElementById("mensagem");

const campoEmail = document.getElementById("email");
const campoSenha = document.getElementById("password");

const botao = formulario?.querySelector(".submit-button");

if (formulario && mensagem && campoEmail && campoSenha && botao) {

    async function verificarSessao() {
        const { data, error } = await supabase.auth.getSession();

        if (error) {
            console.error(error);
            return;
        }

        if (data.session) {
            window.location.replace("perfil.html");
        }
    }

    verificarSessao();

    formulario.addEventListener("submit", async (evento) => {
        evento.preventDefault();

        const email = campoEmail.value.trim();
        const senha = campoSenha.value;

        if (!email || !senha) {
            mensagem.textContent = "Preencha todos os campos.";
            return;
        }

        botao.disabled = true;
        mensagem.textContent = "Verificando seus dados...";

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password: senha
            });

            if (error) {
                if (error.message.includes("Email not confirmed")) {
                    mensagem.textContent = "Confirme seu e-mail antes de entrar.";
                } else if (error.message.includes("Invalid login credentials")) {
                    mensagem.textContent = "E-mail ou senha incorretos.";
                } else {
                    mensagem.textContent = error.message;
                }

                return;
            }

            if (!data.session) {
                mensagem.textContent = "Não foi possível iniciar sua sessão.";
                return;
            }

            mensagem.textContent = "Login realizado!";

            window.location.replace("perfil.html");

        } catch (erro) {
            console.error(erro);
            mensagem.textContent = "Ocorreu um erro inesperado.";

        } finally {
            botao.disabled = false;
        }
    });
}
