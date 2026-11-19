
import { supabase } from "./supabase.js";

// Elementos do HTML
const formulario = document.getElementById("login-form");
const mensagem = document.getElementById("mensagem");

const campoEmail = document.getElementById("email");
const campoSenha = document.getElementById("password");

const botao = formulario?.querySelector(".submit-button");

// Verifica se os elementos existem
if (!formulario || !mensagem || !campoEmail || !campoSenha || !botao) {
    console.error("Não foi possível encontrar os elementos do formulário de login.");
} else {

    // Verifica se já existe uma sessão ativa
    verificarSessao();

    async function verificarSessao() {

        const { data, error } = await supabase.auth.getSession();

        if (error) {
            console.error("Erro ao verificar sessão:", error);
            return;
        }

        if (data.session) {
            window.location.replace("perfil.html");
        }
    }

    // Realiza o login
    formulario.addEventListener("submit", async (evento) => {

        evento.preventDefault();

        const email = campoEmail.value.trim();
        const senha = campoSenha.value;

        if (!email || !senha) {
            mensagem.textContent = "Preencha todos os campos.";
            return;
        }

        // Estado de carregamento
        botao.disabled = true;
        mensagem.textContent = "Verificando seus dados...";

        try {

            const { data, error } = await supabase.auth.signInWithPassword({
                email: email,
                password: senha
            });

            if (error) {

                console.error("Erro no login:", error);

                if (
                    error.message.includes("Invalid login credentials")
                ) {
                    mensagem.textContent = "E-mail ou senha incorretos.";
                } else {
                    mensagem.textContent = "Não foi possível realizar o login. Tente novamente.";
                }

                botao.disabled = false;
                return;
            }

            if (!data.session) {
                mensagem.textContent = "Não foi possível iniciar sua sessão.";
                botao.disabled = false;
                return;
            }

            mensagem.textContent = "Login realizado com sucesso!";

            // A sessão é persistida pelo Supabase
            window.location.replace("perfil.html");

        } catch (erro) {

            console.error("Erro inesperado:", erro);

            mensagem.textContent = "Ocorreu um erro. Tente novamente.";

            botao.disabled = false;
        }

    });

}
