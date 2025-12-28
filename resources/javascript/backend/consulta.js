async function cadastrarConsulta() {
    const idCliente = document.getElementById('tutor-consulta-cadastro').value;
    const idPet = document.getElementById('pet-consulta-cadastro').value;
    const idFuncionario = document.getElementById('veterinario-consulta-cadastro').value;
    const valorConsulta = document.getElementById('valor-consulta-cadastro').value;
    const valorMedicamentos = document.getElementById('valor-medicamento-cadastro').value;
    const observacoes = document.getElementById('descricao-consulta-cadastro').value;

    if (!idCliente || !idPet || !idFuncionario || !valorConsulta) {
        alert("Por favor, preencha todos os campos obrigatórios (Tutor, Pet, Veterinário e Valor da Consulta).");
        return;
    }

    const limparMoeda = (valor) => {
        if (!valor) return 0.0;
        return parseFloat(valor.replace(/\s/g, '').replace('R$', '').replace('.', '').replace(',', '.'));
    };

    const novaConsulta = {
        idCliente: parseInt(idCliente),
        idPet: parseInt(idPet),
        idFuncionario: parseInt(idFuncionario),
        valorConsulta: limparMoeda(valorConsulta),
        valorMedicamentos: limparMoeda(valorMedicamentos),
        observacoes: observacoes
    };

    try {
        const response = await fetch('http://localhost:8080/consultas', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(novaConsulta)
        });

        if (response.ok) {
            alert("Consulta cadastrada com sucesso!");
            fecharModalNovaConsulta();

            listarConsultas();
        } else {
            const erro = await response.json();
            alert("Erro ao salvar consulta: " + (erro.mensagem || "Erro desconhecido"));
        }
    } catch (error) {
        console.error("Erro na requisição:", error);
        alert("Não foi possível conectar ao servidor.");
    }
}

async function listarConsultas() {
    const corpoTabela = document.querySelector('#tabela-consultas tbody');

    try {
        const response = await fetch('http://localhost:8080/consultas');

        if (!response.ok) {
            if (response.status === 404 || response.status === 204) {
                corpoTabela.innerHTML = '<tr><td colspan="6">Nenhuma consulta agendada.</td></tr>';
                return;
            }
            throw new Error("Erro ao buscar consultas");
        }

        const resultado = await response.json();

        const listaConsultas = resultado.vendas || [];

        corpoTabela.innerHTML = "";

        if (listaConsultas.length === 0) {
            corpoTabela.innerHTML = '<tr><td colspan="6">Nenhuma consulta encontrada.</td></tr>';
            return;
        }

        listaConsultas.forEach(consulta => {
            const linha = document.createElement('tr');

            const valorConsulta = consulta.valorConsulta ?
                consulta.valorConsulta.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : "R$ 0,00";

            const valorMedicamentos = consulta.valorMedicamentos ?
                consulta.valorMedicamentos.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : "R$ 0,00";
            linha.innerHTML = `
                <td>${consulta.nomeCliente || '---'}</td>
                <td>${consulta.nomePet || '---'}</td>
                <td>${consulta.nomeFuncionario || '---'}</td>
                <td>${valorConsulta}</td>
                <td>${valorMedicamentos}</td>
                <td title="${consulta.observacoes}">${consulta.observacoes || 'Sem observações'}</td>
            `;

            corpoTabela.appendChild(linha);
        });

    } catch (error) {
        console.error("Erro ao listar consultas:", error);
        corpoTabela.innerHTML = '<tr><td colspan="6" style="color: red;">Erro ao carregar consultas.</td></tr>';
    }
}

listarConsultas();

async function carregarDadosIniciaisConsulta() {
    try {
        carregarClientesNoSelectCadastrarConsulta()

        const resVets = await fetch('http://localhost:8080/funcionarios');
        const dadosVets = await resVets.json();
        const selectVet = document.getElementById('veterinario-consulta-cadastro');

        selectVet.innerHTML = '<option value="">Selecione um veterinário</option>';
        (dadosVets.funcionarios || dadosVets).forEach(v => {
            if (v.cargoNome === "Veterinário" || v.cargoF === "Veterinário") {
                selectVet.innerHTML += `<option value="${v.id || v.idFuncionario}">${v.nome || v.nomeF}</option>`;
            }
        });

    } catch (error) {
        console.error("Erro ao carregar dados iniciais:", error);
    }
}

async function carregarPetsPorTutor() {
    const idTutor = document.getElementById('tutor-consulta-cadastro').value;
    const selectPet = document.getElementById('pet-consulta-cadastro');

    if (!idTutor) {
        selectPet.innerHTML = '<option value="">Selecione o tutor primeiro</option>';
        return;
    }

    try {
        selectPet.innerHTML = '<option value="">Carregando pets...</option>';

        const response = await fetch(`http://localhost:8080/pets/tutor/${idTutor}`);
        const dados = await response.json();
        const listaPets = dados.pets || dados;

        selectPet.innerHTML = '<option value="">Selecione um pet</option>';
        listaPets.forEach(pet => {
            selectPet.innerHTML += `<option value="${pet.idPet}">${pet.nomePet}</option>`;
        });
    } catch (error) {
        selectPet.innerHTML = '<option value="">Erro ao carrerar pets</option>';
    }
}