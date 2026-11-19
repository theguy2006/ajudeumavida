
import { supabase } from "./supabase.js";

const cards = document.querySelectorAll(".card-ong");

console.log("Sistema de favoritos carregado!");
console.log("Cards encontrados:", cards.length);

let usuario = null;
let favoritos = [];

// Cria os corações imediatamente
cards.forEach(card => {

    const botao = document.createElement("button");

    botao.type = "button";
    botao.className = "botao-favorito";
    botao.textContent = "♡";
    botao.setAttribute("aria-label", "Adicionar aos favoritos");

    card.appendChild(botao);

    botao.addEventListener("click", async () => {

        if (!usuario) {
            alert("Entre na sua conta para adicionar favoritos.");
            window.location.href = "login.html";
            return;
        }

        const id = card.dataset.id;
        const titulo = card.querySelector("h3").textContent.trim();
        const imagem = card.querySelector("img");
        const link = card.querySelector(".conteudo-card a");

        botao.disabled = true;

        if (favoritos.includes(id)) {

            const { error } = await supabase
                .from("favoritos")
                .delete()
                .eq("usuario_id", usuario.id)
                .eq("item_id", id);

            if (error) {
                console.error(error);
                alert("Erro ao remover favorito.");
            } else {
                favoritos = favoritos.filter(item => item !== id);
                atualizarBotao(botao, false);
            }

        } else {

            const { error } = await supabase
                .from("favoritos")
                .insert({
                    usuario_id: usuario.id,
                    item_id: id,
                    tipo: "ong",
                    titulo: titulo,
                    imagem_url: new URL(
                        imagem.getAttribute("src"),
                        window.location.href
                    ).href,
                    pagina_url: link.href
                });

            if (error) {
                console.error(error);
                alert("Erro ao adicionar favorito.");
            } else {
                favoritos.push(id);
                atualizarBotao(botao, true);
            }
        }

        botao.disabled = false;
    });

});

// Atualiza a aparência do coração
function atualizarBotao(botao, ativo) {

    botao.textContent = ativo ? "♥" : "♡";

    botao.classList.toggle("favoritado", ativo);

    botao.setAttribute(
        "aria-label",
        ativo ? "Remover dos favoritos" : "Adicionar aos favoritos"
    );
}

// Conecta ao Supabase e recupera os favoritos
async function carregarFavoritos() {
    
async function carregarFavoritos() {
    try {

        // Verifica o usuário conectado
        const { data: resultado, error: erroUsuario } =
            await supabase.auth.getUser();

        if (erroUsuario) {
            throw erroUsuario;
        }

        usuario = resultado.user;

        if (!usuario) {
            console.log("Nenhum usuário conectado.");
            return;
        }

        console.log("Usuário conectado:", usuario.id);

        // Busca os favoritos no Supabase
        const { data: dados, error: erroFavoritos } =
            await supabase
                .from("favoritos")
                .select("item_id")
                .eq("usuario_id", usuario.id);

        if (erroFavoritos) {
            throw erroFavoritos;
        }

        favoritos = (dados || []).map(item => item.item_id);

        // Atualiza os corações
        cards.forEach(card => {

            const botao = card.querySelector(".botao-favorito");

            if (!botao) return;

            atualizarBotao(
                botao,
                favoritos.includes(card.dataset.id)
            );

        });

        console.log("Favoritos carregados:", favoritos);

    } catch (erro) {

        console.error("Erro ao carregar favoritos:", erro);

    }
}

carregarFavoritos();}
