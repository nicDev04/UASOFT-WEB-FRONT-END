function abrirModalNovoProduto() {
    document.querySelector('.modal-container-cadastrarProd').style.display = 'flex';

    carregarMarcasNoSelect();
    carregarGruposNoSelect();
}
function fecharModalNovoProduto() {
    document.querySelector('.modal-container-cadastrarProd').style.display = 'none';
}

async function abrirModalEditarProduto(id) {
    const modal = document.querySelector('.modal-container-editarProd');
    modal.style.display = "flex";
    
    carregarMarcasNoSelectEditar();
    carregarGruposNoSelectEditar();

    let produto = await listarProdutoPorId(id);

    document.getElementById('nome-produto-editar').value = produto.nome;
    document.getElementById('unidade-produto-editar').value = produto.unVenda;
    document.getElementById('valor-produto-editar').value = produto.valorProd;
    document.getElementById('descricao-produto-editar').value = produto.descricao;

    selecionarPorTexto('grupo-produto-editar', produto.grupo);
    selecionarPorTexto('marca-produto-editar', produto.marca);

    modal.setAttribute('produto-id', id);
}


function fecharModalEditarProduto() {
    document.querySelector('.modal-container-editarProd').style.display = 'none';
}


function selecionarPorTexto(idSelect, textoAlvo) {
    const select = document.getElementById(idSelect);
    const opcoes = select.options;

    for (let i = 0; i < opcoes.length; i++) {
        if (opcoes[i].textContent === textoAlvo) {
            select.selectedIndex = i;
            return;
        }
    }
}