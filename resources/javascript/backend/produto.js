async function cadastrarProduto() {
    const nome = document.getElementById('nome-produto-cadastro').value;
    const unidadeVenda = document.getElementById('unidade-produto-cadastro').value;
    const marca = document.getElementById('marca-produto-cadastro').value;
    const valor = document.getElementById('valor-produto-cadastro').value;
    const grupo = document.getElementById('grupo-produto-cadastro').value;
    const descricao = document.getElementById('descricao-produto-cadastro').value;

    const dadosProduto = {
        nome: nome,
        unVenda: parseInt(unidadeVenda),
        marcaId: marca,
        valor: parseFloat(valor),
        grupoId: grupo,
        descricao: descricao
    };

    try {
        const response = await fetch('http://localhost:8080/produtos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosProduto)
        });

        const resultado = await response.json();

        if (response.ok) {
            alert(resultado.mensagem); 
            
            fecharModalNovoProduto();
            listarProdutos(); 
        } else {
            alert(resultado.mensagem || "Erro ao cadastrar");
        }
    } catch (error) {
        alert("Erro de conexão com o servidor.");
    }
}

async function editarProduto() {
    const modal = document.querySelector('.modal-container-editarProd');
    
    const idProduto = modal.getAttribute('produto-id');

    const nome = document.getElementById('nome-produto-editar').value;
    const unidadeVenda = document.getElementById('unidade-produto-editar').value;
    const valor = document.getElementById('valor-produto-editar').value;
    const descricao = document.getElementById('descricao-produto-editar').value;
    const marcaId = document.getElementById('marca-produto-editar').value;
    const grupoId = document.getElementById('grupo-produto-editar').value;
    
    const dadosAtualizados = {
        nome: nome,
        unVenda: parseInt(unidadeVenda),
        valor: parseFloat(valor),
        descricao: descricao,
        marcaId: marcaId,
        grupoId: grupoId,
    };

    try {
        const response = await fetch(`http://localhost:8080/produtos/${idProduto}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dadosAtualizados)
        });

        const resultado = await response.json();

        if (response.ok) {
            alert(resultado.mensagem || "Produto atualizado com sucesso!");
            fecharModalEditarProduto(); 
            listarProdutos();          
        } else {
            alert(resultado.mensagem || "Erro ao atualizar produto");
        }

    } catch (error) {
        alert("Não foi possível conectar ao servidor para atualizar.");
    }
}

async function listarProdutos() {
    const tbody = document.querySelector("#tabela-produtos tbody");

    try {
        const response = await fetch('http://localhost:8080/produtos');
        
        if (!response.ok) {
            throw new Error("Erro ao buscar produtos");
        }

        const dadosJson = await response.json();

        const listaDeProdutos = dadosJson.produtos;

        tbody.innerHTML = "";

        listaDeProdutos.forEach(produto => {
            const tr = document.createElement("tr");

            tr.innerHTML = `
                <td>${produto.nome}</td>
                <td>${produto.unVenda}</td>
                <td>${produto.marca}</td>
                <td>R$ ${produto.valorProd.toFixed(2)}</td>
                <td>${produto.grupo}</td>
                <td>${produto.descricao}</td>
                <td>
                    <button class="btn-edit" onclick="abrirModalEditarProduto(${produto.id})" style="border: none; background: none; cursor:pointer;">
                        <img src="resources/assets/icones/editar-icone.svg" alt="editar">
                    </button>
                </td>
            `;
            
            tbody.appendChild(tr);
        });

    } catch (error) {
        tbody.innerHTML = "<tr><td colspan='6'>Erro ao carregar dados.</td></tr>";
    }
}

listarProdutos();

async function listarProdutoPorId(id) {
    try {
        const response = await fetch(`http://localhost:8080/produtos/${id}`);
        
        if (!response.ok) {
            alert("Erro na requisição ao buscar produto");
            return null;
        }

        const data = await response.json();

        if (data && data.produto) {
            return data.produto;
        }

        return null;
    } catch (error) {
        return null;
    }
}

let produtosCarregados = [];

async function carregarProdutosNoSelect() {
    const selectProduto = document.getElementById('produto-venda-cadastro');

    try {
        const response = await fetch('http://localhost:8080/produtos');
        
        if (!response.ok) {
            throw new Error("Erro ao buscar produtos");
        }

        const resultado = await response.json();
        produtosCarregados = resultado.produtos;

        selectProduto.innerHTML = '<option value="">Selecione um produto:</option>';

        produtosCarregados.forEach(produto => {
            const option = document.createElement("option");
            
            option.value = produto.id; 
            
            const precoFormatado = produto.valorProd.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
            option.textContent = `${produto.nome} - ${precoFormatado}`; 
            
            selectProduto.appendChild(option);
        });

    } catch (error) {
        console.error("Erro ao carregar os produtos:", error);
    }
}