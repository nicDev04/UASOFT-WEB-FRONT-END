async function abrirModalEditarFuncionario(id) {
    const modal = document.querySelector('.modal-container-editarF');
    modal.style.display = 'flex';
    modal.setAttribute('funcionario-id', id);

    const funcionario = await listarFuncionarioPorId(id)

    document.getElementById('nome-funcionario-editar').value = funcionario.nomeF;
    document.getElementById('cpf-funcionario-editar').value = funcionario.cpfF;
    document.getElementById('sexo-funcionario-editar').value = funcionario.sexoF;
    document.getElementById('telefone-funcionario-editar').value = funcionario.telefoneF;
    document.getElementById('endereco-funcionario-editar').value = funcionario.enderecoF;
    document.getElementById('cargo-funcionario-editar').value = funcionario.cargoF;
    document.getElementById('login-funcionario-editar').value = funcionario.login;
    document.getElementById('senha-funcionario-editar').value = "";
}

async function fecharModalEditarFuncionario(id) {
    const modal = document.querySelector('.modal-container-editarF');
    modal.style.display = 'none';
}

async function abrirModalNovoFuncionario() {
    const modal = document.querySelector('.modal-container-cadastrarF');
    modal.style.display = 'flex';
}

async function fecharModalNovoFuncionario() {
    const modal = document.querySelector('.modal-container-cadastrarF');
    modal.style.display = 'none';
}
