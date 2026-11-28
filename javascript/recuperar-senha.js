
import { supabase } from './supabase.js';

const formulario = document.getElementById('recuperar-form');
const mensagem = document.getElementById('mensagem');
const botaoEnviar = document.getElementById('botao-enviar');

formulario.addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();

    mensagem.textContent = 'Enviando e-mail...';
    botaoEnviar.disabled = true;

    try {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: new URL(
                './redefinir-senha.html',
                window.location.href
            ).href
        });

        if (error) {
    console.error('Erro do Supabase:', error);
    mensagem.textContent = error.message;
    return;
}

        mensagem.textContent =
            'Se esse e-mail estiver cadastrado, você receberá um link para redefinir sua senha.';

        formulario.reset();

    } catch (error) {
        console.error('Erro:', error);
        mensagem.textContent = 'Ocorreu um erro. Tente novamente.';
    } finally {
        botaoEnviar.disabled = false;
    }
});
