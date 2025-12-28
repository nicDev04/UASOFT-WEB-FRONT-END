async function cadastrarTutor() {

    const nome = document.getElementById('nome-tutor-cadastro').value;
    const cpf = document.getElementById('cpf-tutor-cadastro').value;
    const sexo = document.getElementById('sexo-tutor-cadastro').value;
    const telefone = document.getElementById('telefone-tutor-cadastro').value;
    const endereco = document.getElementById('endereco-tutor-cadastro').value;

    const dadosTutor = {
        nome: nome,
        cpf: cpf,
        sexo: sexo,
        telefone: telefone,
        endereco: endereco
    };

    if (!nome || !cpf || !sexo) {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return;
    }

    try {
        const response = await fetch('http://localhost:8080/clientes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosTutor)
        });

        const resultado = await response.json();

        if (response.ok) {
            alert(resultado.mensagem);

            fecharModalNovoCliente();
            listarClientes();
        } else {
            alert(resultado.mensagem || "Erro ao cadastrar");
        }

    } catch (error) {
        alert("Erro de conexão com o servidor.");
    }
}

async function editarDadosTutor() {
    const modal = document.querySelector('.modal-container-editarTutor');
    const idTutor = modal.getAttribute("cliente-id")

    const nome = document.getElementById('nome-tutor-editar').value;
    const cpf = document.getElementById('cpf-tutor-editar').value;
    const sexo = document.getElementById('sexo-tutor-editar').value;
    const telefone = document.getElementById('telefone-tutor-editar').value;
    const endereco = document.getElementById('endereco-tutor-editar').value;

    const dadosTutor = {
        nome: nome,
        cpf: cpf,
        sexo: sexo,
        telefone: telefone,
        endereco: endereco
    };

    if (!nome || !cpf || !sexo) {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return;
    }

    try {
        const response = await fetch(`http://localhost:8080/clientes/${idTutor}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosTutor)
        });

        const resultado = await response.json();

        if (response.ok) {
            alert(resultado.mensagem);

            fecharModalEditarCliente();
            listarClientes();
        } else {
            alert(resultado.mensagem || "Erro ao cadastrar");
        }
    } catch (error) {
    }
}

async function listarClientes() {
    const tbody = document.querySelector("#tabela-clientes tbody");

    try {
        const response = await fetch('http://localhost:8080/clientes');

        if (!response.ok) {
            throw new Error("Erro ao buscar produtos");
        }

        const dadosJson = await response.json();

        const listaDeClientes = dadosJson.clientes;

        tbody.innerHTML = "";

        listaDeClientes.forEach(cliente => {
            const tr = document.createElement("tr");

            tr.innerHTML = `
                <td>${cliente.id}</td>
                <td>${cliente.nome}</td>
                <td>${cliente.cpf}</td>
                <td>${cliente.sexo}</td>
                <td>${cliente.endereco}</td>
                <td>${cliente.telefone}</td>
                <td>
                    <button class="btn-edit" onclick="abrirModalEditarCliente(${cliente.id})" style="border: none; background: none; cursor:pointer;">
                        <img src="resources/assets/icones/editar-icone.svg" alt="editar">
                    </button>
                </td>
            `;

            tbody.appendChild(tr);
        });

    } catch (error) {
        tbody.innerHTML = "<tr><td colspan='6'>Erro ao carregar dados.</td></tr>";
    } I
}

listarClientes();

async function listarClientePorId(id) {
    try {
        const response = await fetch(`http://localhost:8080/clientes/${id}`);
        
        if (!response.ok) {
            alert("Erro na requisição ao buscar por dados do cliente");
            return null;
        }

        const data = await response.json();

        if (data && data.cliente) {
            return data.cliente;
        }

        return null;
    } catch (error) {
        return null;
    }
}

async function carregarClientesNoSelectCadastrarVenda() {
    const selectGrupo = document.getElementById('tutor-venda-cadastro');

    try {
        const response = await fetch('http://localhost:8080/clientes');

        const resultado = await response.json();

        const listaClientes = resultado.clientes;

        selectGrupo.innerHTML = '<option value="">Selecione um cliente:</option>';

        listaClientes.forEach(cliente => {
            const option = document.createElement("option"); 
            option.value = cliente.id; 
            option.textContent = `${cliente.nome} - ${cliente.cpf}`; 
            
            selectGrupo.appendChild(option);
        });

    } catch (error) {
        console.error("Erro ao carregar os clientes no select:", error);
    }
}

async function carregarClientesNoSelectCadastrarConsulta() {
    const selectGrupo = document.getElementById('tutor-consulta-cadastro');

    try {
        const response = await fetch('http://localhost:8080/clientes');

        const resultado = await response.json();

        const listaClientes = resultado.clientes;

        selectGrupo.innerHTML = '<option value="">Selecione um cliente:</option>';

        listaClientes.forEach(cliente => {
            const option = document.createElement("option"); 
            option.value = cliente.id; 
            option.textContent = `${cliente.nome} - ${cliente.cpf}`; 
            
            selectGrupo.appendChild(option);
        });

    } catch (error) {
        console.error("Erro ao carregar os clientes no select:", error);
    }
}

async function carregarClientesNoSelectCadastrarPet() {
    const selectGrupo = document.getElementById('tutor-pet-cadastro');

    try {
        const response = await fetch('http://localhost:8080/clientes');

        const resultado = await response.json();

        const listaClientes = resultado.clientes;

        selectGrupo.innerHTML = '<option value="">Selecione um cliente:</option>';

        listaClientes.forEach(cliente => {
            const option = document.createElement("option"); 
            option.value = cliente.id; 
            option.textContent = `${cliente.nome} - ${cliente.cpf}`; 
            
            selectGrupo.appendChild(option);
        });

    } catch (error) {
        console.error("Erro ao carregar os clientes no select:", error);
    }
}

async function carregarClientesNoSelectEditarPet() {
    const selectGrupo = document.getElementById('tutor-pet-editar');

    try {
        const response = await fetch('http://localhost:8080/clientes');

        const resultado = await response.json();

        const listaClientes = resultado.clientes;

        selectGrupo.innerHTML = '<option value="">Selecione um cliente:</option>';

        listaClientes.forEach(cliente => {
            const option = document.createElement("option"); 
            option.value = cliente.id; 
            option.textContent = `${cliente.nome} - ${cliente.cpf}`; 
            
            selectGrupo.appendChild(option);
        });

    } catch (error) {
        console.error("Erro ao carregar os clientes no select:", error);
    }
}