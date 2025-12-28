function abrirModalNovaVenda() {
    document.querySelector('.modal-container-cadastrarC').style.display = 'flex';

    carregarClientesNoSelectCadastrarVenda();
    carregarProdutosNoSelect()
}

function fecharModalNovaVenda() {
    document.querySelector('.modal-container-cadastrarC').style.display = 'none';
}