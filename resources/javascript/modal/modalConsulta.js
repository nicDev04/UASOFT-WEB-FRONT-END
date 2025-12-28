function abrirModalNovaConsulta() {
    const modal = document.querySelector(".modal-container-cadastrar-Consulta");
    modal.style.display = 'flex'; 

    carregarDadosIniciaisConsulta()
}

function fecharModalNovaConsulta() {
    const modal = document.querySelector(".modal-container-cadastrar-Consulta");
    modal.style.display = 'none'; 
}