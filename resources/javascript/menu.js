function trocarTela(nomeTela) {
    const menuLateral = document.querySelector('.menu-lateral');
    const headerMenu = document.querySelector('.header-menu');

    document.querySelectorAll(".tela").forEach(tela => {
        tela.style.display = "none";
    });

    const telaAlvo = document.querySelector(".tela-" + nomeTela);
    if (telaAlvo) {
        telaAlvo.style.display = "flex";
    }

    if (nomeTela !== "login") {
        if (menuLateral) menuLateral.style.display = "flex";
        if (headerMenu) headerMenu.style.display = "flex";
    } else {
        if (menuLateral) menuLateral.style.display = "none";
        if (headerMenu) headerMenu.style.display = "none";
    }

    if (menuLateral) {
        menuLateral.classList.remove('active');
        if (window.innerWidth <= 768) {
            menuLateral.style.display = "none";
        }
    }

    document.querySelectorAll('.navegacao button').forEach(botao => {
        botao.classList.remove('active');
        const acao = botao.getAttribute('onclick');
        if (acao && acao.includes(`'${nomeTela}'`)) {
            botao.classList.add('active');
        }
    });
}

document.querySelector('.open-menu-button').addEventListener('click', () => {
    const menu = document.querySelector('.menu-lateral');
    menu.classList.add('active');
});


document.querySelector('.close-menu-button').addEventListener('click', () => {
    const menu = document.querySelector('.menu-lateral');
    menu.classList.remove('active');
});