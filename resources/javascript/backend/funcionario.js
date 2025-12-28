async function salvarFuncionario() {
    const nome = document.getElementById('nome-funcionario-cadastro').value;
    const cpf = document.getElementById('cpf-funcionario-cadastro').value;
    const sexo = document.getElementById('sexo-funcionario-cadastro').value;
    const telefone = document.getElementById('telefone-funcionario-cadastro').value;
    const endereco = document.getElementById('endereco-funcionario-cadastro').value;
    const cargo = document.getElementById('cargo-funcionario-cadastro').value;
    const usuario = document.getElementById('login-funcionario-cadastro').value;
    const senha = document.getElementById('senha-funcionario-cadastro').value;

    if (!nome || !cpf || !cargo || !usuario || !senha) {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return;
    }

    const novoFuncionario = {
        nome: nome,
        cpf: cpf,
        sexo: sexo,
        telefone: telefone,
        endereco: endereco,
        cargo: cargo,
        usuario: usuario,
        senha: senha
    };

    try {
        const response = await fetch('http://localhost:8080/funcionarios', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(novoFuncionario)
        });

        const resultado = await response.json();

        if (response.ok) {
            alert(resultado.mensagem);
            fecharModalCadastrarFuncionario();
            if (typeof listarFuncionarios === "function") listarFuncionarios();
        } else {
            alert("Erro ao cadastrar funcionário.");
        }
    } catch (error) {
        console.error("Erro:", error);
    }
}

async function editarFuncionario() {
    const modal = document.querySelector('.modal-container-editarF');
    const idFuncionario = modal.getAttribute('funcionario-id');

    const funcionarioEditado = {
        nome: document.getElementById('nome-funcionario-editar').value,
        cpf: document.getElementById('cpf-funcionario-editar').value,
        sexo: document.getElementById('sexo-funcionario-editar').value,
        telefone: document.getElementById('telefone-funcionario-editar').value,
        endereco: document.getElementById('endereco-funcionario-editar').value,
        cargo: parseInt(document.getElementById('cargo-funcionario-editar').value),
        usuario: document.getElementById('login-funcionario-editar').value,
        senha: document.getElementById('senha-funcionario-editar').value
    };

    try {
        const response = await fetch(`http://localhost:8080/funcionarios/${idFuncionario}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(funcionarioEditado)
        });

        if (response.ok) {
            alert(resultado.mensagem);
            fecharModalEditarFuncionario();
            if (typeof listarFuncionarios === "function") listarFuncionarios();
        } else {
            alert("Erro ao atualizar funcionário.");
        }
    } catch (error) {
        console.error("Erro na edição:", error);
    }
}

async function listarFuncionarios() {
    const corpoTabela = document.querySelector('#tabela-funcionarios tbody');

    try {
        const response = await fetch('http://localhost:8080/funcionarios');

        if (!response.ok) {
            alert("Erro ao buscar a lista de funcionários");
        }

        const resutado = await response.json();
        const listaFuncionarios = resutado.funcionarios;

        corpoTabela.innerHTML = "";

        if (listaFuncionarios.length === 0) {
            corpoTabela.innerHTML = '<tr><td colspan="8">Nenhum funcionário encontrado.</td></tr>';
            return;
        }

        listaFuncionarios.forEach(func => {
            const linha = document.createElement('tr');

            linha.innerHTML = `
                <td>${func.idFuncionario}</td>
                <td>${func.nomeF}</td>
                <td>${func.cpfF}</td>
                <td>${func.sexoF}</td>
                <td>${func.telefoneF}</td>
                <td>${func.enderecoF}</td>
                <td>${func.cargoF}</td>
                <td>${func.login}</td>
                <td>
                    <button onclick="abrirModalEditarFuncionario(${func.idFuncionario})" class="btn-edit" style="border: none; background: none; cursor:pointer;">
                        <img src="resources/assets/icones/editar-icone.svg" alt="editar">
                    </button>
                </td>
            `;

            corpoTabela.appendChild(linha);
        });

    } catch (error) {
        console.error("Erro ao listar funcionários:", error);
        corpoTabela.innerHTML = '<tr><td colspan="8" style="color: red;">Erro ao carregar dados do servidor.</td></tr>';
    }
}

listarFuncionarios();

async function listarFuncionarioPorId(id) {
    try {
        const response = await fetch(`http://localhost:8080/funcionarios/${id}`);
        
        if (!response.ok) {
            alert("Erro na requisição ao buscar por dados do cliente");
            return null;
        }

        const resultado = await response.json();

        if (resultado && resultado.funcionario) {
            return resultado.funcionario;
        }

        return null;
    } catch (error) {
        return null;
    }
}