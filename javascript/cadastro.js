
import { supabase } from './supabase.js';

const formulario = document.getElementById('cadastro-form');
const mensagem = document.getElementById('mensagem');

formulario.addEventListener('submit', async (event) => {
    event.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value;
    const confirmarSenha = document.getElementById('confirmar-senha').value;

    if (senha !== confirmarSenha) {
        mensagem.textContent = 'As senhas não coincidem.';
        return;
    }

    mensagem.textContent = 'Criando sua conta...';

    try {
        const { data, error } = await supabase.auth.signUp({
            email,
            password: senha,
            options: {
                emailRedirectTo: new URL(
                    './verificar-email.html',
                    window.location.href
                ).href,

                data: {
                    full_name: nome
                }
            }
        });

        if (error) {
            mensagem.textContent = error.message;
            return;
        }

        mensagem.textContent = data.session
            ? 'Conta criada com sucesso! Você já pode entrar.'
            : 'Conta criada! Verifique seu e-mail para confirmar o cadastro.';

        formulario.reset();

    } catch (error) {
        console.error('Erro no cadastro:', error);
        mensagem.textContent = 'Ocorreu um erro ao criar sua conta.';
    }
});
