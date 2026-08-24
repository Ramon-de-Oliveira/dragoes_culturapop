// Seleciona todas as imagens dos cards
const imagensDragoes = document.querySelectorAll(".card-dragao img");

// Percorre cada imagem encontrada
imagensDragoes.forEach(function(imagem) {

    // Adiciona um evento de clique à imagem
    imagem.addEventListener("click", function() {

        // Encontra o card onde a imagem está
        const card = imagem.parentElement;

        // Encontra a descrição dentro desse card
        const descricao = card.querySelector(".descricao");

        // Adiciona ou remove a classe "visivel"
        descricao.classList.toggle("visivel");

    });

});