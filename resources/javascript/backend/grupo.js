async function carregarGruposNoSelect() {
    const selectGrupo = document.getElementById('grupo-produto-cadastro');

    try {
        const response = await fetch('http://localhost:8080/grupos');
        
        if (!response.ok) {
            throw new Error("Erro ao buscar marcas");
        }

        const dadosJson = await response.json();
        const listaGrupos = dadosJson.grupos;

    
        selectGrupo.innerHTML = '<option value="">Selecione um grupo:</option>';

        listaGrupos.forEach(marca => {
            const option = document.createElement("option");
            option.value = marca.idGrupo; 
            option.textContent = marca.nomeGrupo; 
            
            selectGrupo.appendChild(option);
        });

    } catch (error) {
        
    }
}

async function carregarGruposNoSelectEditar() {
    const selectGrupo = document.getElementById('grupo-produto-editar');

    try {
        const response = await fetch('http://localhost:8080/grupos');
        
        if (!response.ok) {
            throw new Error("Erro ao buscar marcas");
        }

        const dadosJson = await response.json();
        const listaGrupos = dadosJson.grupos;

    
        selectGrupo.innerHTML = '<option value="">Selecione um grupo:</option>';

        listaGrupos.forEach(marca => {
            const option = document.createElement("option");
            option.value = marca.idGrupo; 
            option.textContent = marca.nomeGrupo; 
            
            selectGrupo.appendChild(option);
        });

    } catch (error) {
        
    }
}