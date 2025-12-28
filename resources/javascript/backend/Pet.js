async function salvarPet() {
    const nome = document.getElementById('nome-pet-cadastro').value;
    const idTutor = document.getElementById('tutor-pet-cadastro').value;
    const sexo = document.getElementById('sexo-pet-cadastro').value;
    const idEspecie = document.getElementById('especie-pet-cadastro').value;
    const idRaca = document.getElementById('raca-pet-cadastro').value;
    const dataNascimentoRaw = document.getElementById('dataNasc-pet-cadastro').value;

    const dataNascimento = dataNascimentoRaw.split('/').reverse().join('-');

    if (!nome || !idTutor || !idRaca || !dataNascimento) {
        alert("Por favor, preencha todos os campos obrigatórios (Nome, Tutor, Raça e Data).");
        return;
    }

    const novoPet = {
        nome: nome,
        clienteId: parseInt(idTutor),
        racaId: parseInt(idRaca),
        especieId: parseInt(idEspecie),
        sexo: sexo,
        dataNascimento: dataNascimento
    };

    try {
        const response = await fetch('http://localhost:8080/pets', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(novoPet)
        });

        if (response.ok) {
            alert("Pet cadastrado com sucesso!");
            
            fecharModalNovoPet();
            carregarListaPets();
        } else {
            const erro = await response.json();
            alert("Erro ao cadastrar: " + (erro.mensagem || "Verifique os dados."));
        }
    } catch (error) {
        alert("Erro ao conectar com o servidor.");
    }
}

async function editarPet() {
    const modal = document.querySelector('.modal-container-editarP')
    const idPet = modal.getAttribute("pet-id")
    
    const nome = document.getElementById('nome-pet-editar').value;
    const idTutor = document.getElementById('tutor-pet-editar').value;
    const sexo = document.getElementById('sexo-pet-editar').value;
    const idEspecie = document.getElementById('especie-pet-editar').value;
    const idRaca = document.getElementById('raca-pet-editar').value;
    const dataNascimentoRaw = document.getElementById('dataNasc-pet-editar').value;

    const dataNascimento = dataNascimentoRaw.split('/').reverse().join('-');

    if (!nome || !idTutor || !idRaca || !dataNascimento) {
        alert("Por favor, preencha todos os campos obrigatórios (Nome, Tutor, Raça e Data).");
        return;
    }

    const novoPet = {
        nome: nome,
        clienteId: parseInt(idTutor),
        racaId: parseInt(idRaca),
        especieId: parseInt(idEspecie),
        sexo: sexo,
        dataNascimento: dataNascimento
    };

    try {
        const response = await fetch(`http://localhost:8080/pets/${idPet}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(novoPet)
        });

        const resultado = await response.json();

        if (response.ok) {
            alert(resultado.mensagem);
            
            fecharModalEditarPet();
            listarPets();
        } else {
            const erro = await response.json();
            alert("Erro ao cadastrar: " + (erro.mensagem || "Verifique os dados."));
        }
    } catch (error) {
        alert("Erro ao conectar com o servidor.");
    }
}

async function listarPetPorId(id) {
    try {
        const response = await fetch(`http://localhost:8080/pets/${id}`);
        
        if (!response.ok) {
            alert("Erro na requisição ao buscar por dados do pet");
            return null;
        }

        const data = await response.json();

        if (data && data.pet) {
            return data.pet;
        }

        return null;
    } catch (error) {
        return null;
    }
}

async function listarPets() {
    const corpoTabela = document.querySelector('#tabela-pets tbody');

    try {
        const response = await fetch('http://localhost:8080/pets');

        if (!response.ok) {
            throw new Error("Erro ao buscar a lista de pets");
        }

        const dadosJson = await response.json();
        const listaPets = dadosJson.pets;

        corpoTabela.innerHTML = "";

        if (listaPets.length === 0) {
            corpoTabela.innerHTML = '<tr><td colspan="7">Nenhum pet cadastrado.</td></tr>';
            return;
        }

        listaPets.forEach(pet => {
            const linha = document.createElement('tr');

            const dataBR = pet.dataNascPet ? pet.dataNascPet.split('-').reverse().join('/') : "---";

            linha.innerHTML = `
                <td>${pet.idPet}</td>
                <td>${pet.nomePet}</td>
                <td>${pet.tutor}</td>
                <td>${pet.sexoPet}</td>
                <td>${pet.especie}</td>
                <td>${pet.raca}</td>
                <td>${dataBR}</td>
                <td>
                    <button class="btn-edit" onclick="abrirModalEditarPet(${pet.idPet})" style="border: none; background: none; cursor:pointer;">
                        <img src="resources/assets/icones/editar-icone.svg" alt="editar">
                    </button>
                </td>
            `;

            corpoTabela.appendChild(linha);
        });

    } catch (error) {
        console.error("Erro:", error);
        corpoTabela.innerHTML = '<tr><td colspan="7" style="color: red;">Erro ao carregar dados.</td></tr>';
    }
}

listarPets();
