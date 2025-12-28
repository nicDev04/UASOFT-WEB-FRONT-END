async function carregarEspecies() {
    const selectEspecie = document.getElementById('especie-pet-editar');

    try {
        const response = await fetch('http://localhost:8080/especies');
        const resultado = await response.json();

        const listaEspecies = resultado.especies;

        selectEspecie.innerHTML = '<option value="">Selecione uma espécie:</option>';
        listaEspecies.forEach(especie => {
            const option = document.createElement("option");
            option.value = especie.id;
            option.textContent = especie.nomeEspecie; 
            selectEspecie.appendChild(option);
        });
    } catch (error) {
        console.error("Erro ao buscar espécies:", error);
    }
}

async function carregarEspeciesEditar() {
    const selectEspecie = document.getElementById('especie-pet-editar');

    try {
        const response = await fetch('http://localhost:8080/especies');
        const resultado = await response.json();

        const listaEspecies = resultado.especies;

        selectEspecie.innerHTML = '<option value="">Selecione uma espécie:</option>';
        listaEspecies.forEach(especie => {
            const option = document.createElement("option");
            option.value = especie.id;
            option.textContent = especie.nomeEspecie; 
            selectEspecie.appendChild(option);
        });
    } catch (error) {
        console.error("Erro ao buscar espécies:", error);
    }
}

async function carregarRacasPorEspecie() {
    const idEspecie = document.getElementById('especie-pet-cadastro').value;
    const selectRaca = document.getElementById('raca-pet-cadastro');

    if (!idEspecie) {
        selectRaca.innerHTML = '<option value="">Selecione a espécie primeiro</option>';
        return;
    }

    try {
        selectRaca.innerHTML = '<option value="">Carregando...</option>';

        const response = await fetch(`http://localhost:8080/racas/especie/${idEspecie}`);
        
        if (!response.ok) alert("Erro ao buscar raças");

        const resultado = await response.json();
        const listaRacas = resultado.racas;

        selectRaca.innerHTML = '<option value="">Selecione uma raça:</option>';
        
        listaRacas.forEach(raca => {
            const option = document.createElement("option");
            option.value = raca.idRaca; 
            option.textContent = raca.nomeRaca; 
            selectRaca.appendChild(option);
        });

    } catch (error) {
        console.error("Erro ao buscar raças:", error);
        selectRaca.innerHTML = '<option value="">Erro ao carregar raças</option>';
    }
}

async function carregarRacasPorEspecieEditar() {
    const idEspecie = document.getElementById('especie-pet-editar').value;
    const selectRaca = document.getElementById('raca-pet-editar');

    if (!idEspecie) {
        selectRaca.innerHTML = '<option value="">Selecione a espécie primeiro</option>';
        return;
    }

    try {
        selectRaca.innerHTML = '<option value="">Carregando...</option>';

        const response = await fetch(`http://localhost:8080/racas/especie/${idEspecie}`);
        
        if (!response.ok) alert("Erro ao buscar raças");

        const resultado = await response.json();
        const listaRacas = resultado.racas;

        selectRaca.innerHTML = '<option value="">Selecione uma raça:</option>';
        
        listaRacas.forEach(raca => {
            const option = document.createElement("option");
            option.value = raca.idRaca; 
            option.textContent = raca.nomeRaca; 
            selectRaca.appendChild(option);
        });

    } catch (error) {
        console.error("Erro ao buscar raças:", error);
        selectRaca.innerHTML = '<option value="">Erro ao carregar raças</option>';
    }
}