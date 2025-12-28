function abrirModalNovoPet() {
    document.querySelector('.modal-container-cadastrarP').style.display = 'flex';

    carregarEspecies();
    carregarClientesNoSelectCadastrarPet();

}
function fecharModalNovoPet() {
    document.querySelector('.modal-container-cadastrarP').style.display = 'none';
}

async function abrirModalEditarPet(id) {
    const modal = document.querySelector('.modal-container-editarP')

    modal.style.display = 'flex';
    modal.setAttribute('pet-id', id);

    await carregarClientesNoSelectEditarPet()
    await carregarEspeciesEditar();
    
    let pet = await listarPetPorId(id);


    const dataBR = pet.dataNascPet ? pet.dataNascPet.split('-').reverse().join('/') : "---";

    document.getElementById('nome-pet-editar').value = pet.nomePet;
    document.getElementById('sexo-pet-editar').value = pet.sexoPet;
    document.getElementById('dataNasc-pet-editar').value = dataBR;
    document.getElementById('tutor-pet-editar').value = pet.idTutor;
    document.getElementById('especie-pet-editar').value = pet.idEspecie;

    await carregarRacasPorEspecieEditar();
    document.getElementById('raca-pet-editar').value = pet.idRaca;
}

function fecharModalEditarPet() {
    document.querySelector('.modal-container-editarP').style.display = 'none';
}