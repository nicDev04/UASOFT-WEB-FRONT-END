function loginTeste(event) {
    event.preventDefault();
    trocarTela('vendas');
    localStorage.setItem("id", "1")
    limparFormularioLogin();
}

function verificarLogin() {
    if (localStorage.getItem("id")) {
        AfterLogin();
        trocarTela('vendas');
    } else {
        trocarTela('login');
    }
}

document.addEventListener("DOMContentLoaded", function () {
    verificarLogin();
});

function logoutTeste() {
    trocarTela('login');
}
