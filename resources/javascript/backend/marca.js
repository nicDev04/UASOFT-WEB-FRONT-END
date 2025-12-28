async function carregarMarcasNoSelect() {
    const selectMarca = document.getElementById('marca-produto-cadastro');

    try {
        const response = await fetch('http://localhost:8080/marcas');
        
        if (!response.ok) {
            throw new Error("Erro ao buscar marcas");
        }

        const dadosJson = await response.json();
        const listaMarcas = dadosJson.marcas;

    
        selectMarca.innerHTML = '<option value="">Selecione uma marca:</option>';

        listaMarcas.forEach(marca => {
            const option = document.createElement("option");
            option.value = marca.idGrupo; 
            option.textContent = marca.nomeGrupo; 
            
            selectMarca.appendChild(option);
        });

    } catch (error) {
        
    }
}

async function carregarMarcasNoSelectEditar() {
    const selectMarca = document.getElementById('marca-produto-editar');

    try {
        const response = await fetch('http://localhost:8080/marcas');
        
        if (!response.ok) {
            throw new Error("Erro ao buscar marcas");
        }

        const dadosJson = await response.json();
        const listaMarcas = dadosJson.marcas;

    
        selectMarca.innerHTML = '<option value="">Selecione uma marca:</option>';

        listaMarcas.forEach(marca => {
            const option = document.createElement("option");
            option.value = marca.idGrupo; 
            option.textContent = marca.nomeGrupo; 
            
            selectMarca.appendChild(option);
        });

    } catch (error) {
        
    }
}

