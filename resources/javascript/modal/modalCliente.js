function abrirModalNovoCliente() {
    document.querySelector('.modal-container-cadastrarTutor').style.display = 'flex';
    
}
function fecharModalNovoCliente() {
    document.querySelector('.modal-container-cadastrarTutor').style.display = 'none';
}

async function abrirModalEditarCliente(id) {
    const modal = document.querySelector('.modal-container-editarTutor')
    modal.style.display = 'flex'; 

    modal.setAttribute('cliente-id', id);

    
    let cliente = await listarClientePorId(id);
    
    document.getElementById('nome-tutor-editar').value = cliente.nome;
    document.getElementById('cpf-tutor-editar').value = cliente.cpf;
    document.getElementById('sexo-tutor-editar').value = cliente.sexo;
    document.getElementById('telefone-tutor-editar').value = cliente.telefone;
    document.getElementById('endereco-tutor-editar').value = cliente.endereco;
}

function fecharModalEditarCliente() {
    document.querySelector('.modal-container-editarTutor').style.display = 'none'; 
}