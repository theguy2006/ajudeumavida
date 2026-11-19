
import { supabase } from "./supabase.js";

// Elementos da página
const nomeElemento = document.getElementById("nome");
const emailElemento = document.getElementById("email");
const formulario = document.getElementById("perfil-form");
const mensagem = document.getElementById("mensagem-perfil");

// Verificar usuário conectado
const { data: { user }, error } =
    await supabase.auth.getUser();

if (error || !user) {
    window.location.replace("login.html");
} else {

    // Buscar perfil no banco
    const { data: perfil, error: erroBusca } =
        await supabase
            .from("perfis")
            .select("*")
            .eq("id", user.id)
            .maybeSingle();

    if (erroBusca) {
        console.error(erroBusca);
        mensagem.textContent = "Erro ao carregar perfil.";
    }

    // Recuperar dados
    const nome = perfil?.nome_completo ||
        user.user_metadata?.full_name || "Usuário";

    const email = user.email || "";

    // Mostrar informações
    nomeElemento.textContent = nome;
    emailElemento.textContent = email;

    document.getElementById("nome-detalhe").textContent = nome;
    document.getElementById("email-detalhe").textContent = email;

    document.querySelector(".avatar span").textContent =
        nome.charAt(0).toUpperCase();

    // Preencher formulário
    document.getElementById("nome-completo").value =
        perfil?.nome_completo || nome;

    document.getElementById("cidade").value =
        perfil?.cidade || "";

    document.getElementById("estado").value =
        perfil?.estado || "";

    // Salvar alterações
    formulario.addEventListener("submit", async (event) => {

        event.preventDefault();

        const nomeCompleto =
            document.getElementById("nome-completo").value.trim();

        const cidade =
            document.getElementById("cidade").value.trim();

        const estado =
            document.getElementById("estado").value.trim();

        if (!nomeCompleto) {
            mensagem.textContent = "Informe seu nome.";
            return;
        }

        mensagem.textContent = "Salvando informações...";

        const { error: erroSalvar } = await supabase
            .from("perfis")
            .upsert({
                id: user.id,
                nome_completo: nomeCompleto,
                cidade: cidade,
                estado: estado,
                atualizado_em: new Date().toISOString()
            });

        if (erroSalvar) {
            mensagem.textContent = "Erro ao salvar perfil.";
            console.error(erroSalvar);
            return;
        }

        // Atualizar também o nome nos metadados do usuário
        const { error: erroNome } = await supabase.auth.updateUser({
            data: { full_name: nomeCompleto }
        });

        if (erroNome) {
            console.error("Erro ao atualizar nome da conta:", erroNome);
        }

        // Atualizar informações na tela
        nomeElemento.textContent = nomeCompleto;
        document.getElementById("nome-detalhe").textContent =
            nomeCompleto;

        document.querySelector(".avatar span").textContent =
            nomeCompleto.charAt(0).toUpperCase();

        mensagem.textContent = "Perfil atualizado com sucesso!";
    });
}

// Encerrar sessão
document.getElementById("logout").addEventListener(
    "click",
    async () => {

        const { error } = await supabase.auth.signOut({
            scope: "local"
        });

        if (error) {
            alert("Não foi possível sair da conta.");
            console.error(error);
            return;
        }

        window.location.replace("login.html");
    }
);
