const modais = {
    venda: document.querySelector('.modal-container-cadastrarC'),
    pet: document.querySelector('.modal-container-cadastrarP'),
    petEdit: document.querySelector('.modal-container-editarP'),
    func: document.querySelector('.modal-container-cadastarF'),
    funcEdit: document.querySelector('.modal-container-editarF'),
    consulta: document.querySelector('.modal-container-cadastrar-Consulta'),
    produto: document.querySelector('.modal-container-cadastrarProd'),
    prodEdit: document.querySelector('.modal-container-editarProd'),
    tutor: document.querySelector('.modal-container-cadastrarTutor'),
    tutorEdit: document.querySelector('.modal-container-editarTutor')
};

function abrirModal(tipo) {
    if (modais[tipo]) {
        modais[tipo].style.display = 'flex';
    }
}

function fecharModal() {
    Object.values(modais).forEach(modal => {
        modal.style.display = 'none';
    });
}