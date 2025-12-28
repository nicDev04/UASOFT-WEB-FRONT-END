async function login(event) {
    event.preventDefault();

    const loginInput = document.getElementById("loginform-usuario").value;
    const senhaInput = document.getElementById("loginform-senha").value;

    if (!loginInput || !senhaInput) {
        alert("Preencha todos os campos!");
        return;
    }

    try {
        const response = await fetch("http://localhost:8080/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                usuario: loginInput, 
                senha: senhaInput
            }),
            credentials: 'include'
        });

        const data = await response.json();

        if (response.ok && data.usuario) {
            localStorage.setItem("id", data.usuario.idF);
            localStorage.setItem("nome", data.usuario.nomeF);
            localStorage.setItem("login", data.usuario.loginF);
            localStorage.setItem("cargo", data.usuario.cargoF);

            trocarTela('vendas');
        } else {
            alert(data.mensagem || "Usuário ou senha inválidos.");
        }

    } catch (error) {
        console.error("Erro no login:", error);
        alert("Não foi possível conectar ao servidor.");
    }
}

function verificarLogin() {
    if (localStorage.getItem("id")) {
        trocarTela('vendas');

    } else {
        trocarTela('login');
    }
}

document.addEventListener("DOMContentLoaded", function () {
    verificarLogin();
});

function logout() {
    fetch("http://localhost:8080/logout", {
        method: "POST",
        headers: {
                "Content-Type": "application/json",
            },
    }).then(response => {
        if (response.ok) {
            trocarTela('login');
            document.getElementById("loginform-usuario").value = "";
            document.getElementById("loginform-senha").value = "";

            localStorage.removeItem("id");
            localStorage.removeItem("nome");
            localStorage.removeItem("nivel");
        }
    });
}