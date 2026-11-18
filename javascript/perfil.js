
import { supabase } from "./supabase.js";

// Verificar usuário conectado
const { data: { user }, error } =
    await supabase.auth.getUser();

if (error || !user) {
    window.location.replace("login.html");
} else {

    document.getElementById("nome").textContent =
        user.user_metadata.full_name || "Usuário";

    document.getElementById("email").textContent =
        user.email;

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
            return;
        }

        window.location.replace("login.html");

    }
);
