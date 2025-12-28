async function cadastrarVenda() {
    const idTutor = document.getElementById('tutor-venda-cadastro').value;
    const idProduto = document.getElementById('produto-venda-cadastro').value;
    const quantidade = document.getElementById('quantidade-venda-cadastro').value;
    const valor = document.getElementById('valor-venda-cadastro').value;

    const dadosVenda = {
        idTutor: idTutor,
        idProduto: idProduto,
        qtdProduto: quantidade,
        totalVenda: valor
    };

     try {
        const response = await fetch('http://localhost:8080/vendas', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosVenda)
        });

        const resultado = await response.json();

        if (response.ok) {
            alert(resultado.mensagem);

            fecharModalNovaVenda();
            listarVendas();
        } else {
            alert(resultado.mensagem || "Erro ao cadastrar");
        }

    } catch (error) {
        alert("Erro de conexão com o servidor.");
    }

}

function calcularTotalVenda() {
    const idProdutoSelecionado = document.getElementById('produto-venda-cadastro').value;
    const quantidade = document.getElementById('quantidade-venda-cadastro').value;
    const campoValor = document.getElementById('valor-venda-cadastro');

  
    const produto = produtosCarregados.find(p => p.id == idProdutoSelecionado);

    if (produto && quantidade > 0) {
        const total = produto.valorProd * quantidade;
        campoValor.value = total.toFixed(2); 
    } else {
        campoValor.value = "";
    }
}

async function listarVendas() {
    const tbody = document.querySelector("#tabela-vendas tbody");

    try {
        const response = await fetch('http://localhost:8080/vendas');
        
        if (!response.ok) {
            throw new Error("Erro ao buscar produtos");
        }

        const resultado = await response.json();

        const listaDeVendas = resultado.vendas;

        tbody.innerHTML = "";

        listaDeVendas.forEach(venda => {
            const tr = document.createElement("tr");

            tr.innerHTML = `
                <td>${venda.tutor}</td>
                <td>${venda.produto}</td>
                <td>${venda.qtdProduto}</td>
                <td>R$ ${venda.totalVenda.toFixed(2)}</td>
                <td>${new Date(venda.dataVenda).toLocaleDateString('pt-BR', {timeZone: 'UTC'})}</td>
            `;
            
            tbody.appendChild(tr);
        });

    } catch (error) {
        tbody.innerHTML = "<tr><td colspan='6'>Erro ao carregar dados.</td></tr>";
    }
}

listarVendas();