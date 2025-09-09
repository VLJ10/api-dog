'use strict'

//debugger

const botaoPesquisar = document.getElementById('btn')


async function buscarImagens (raca){
    const url = `https://dog.ceo/api/breed/${raca}/images`
    const response = await fetch(url)
    const imagens = await response.json()
    console.log(imagens.message)
    return imagens.message
}

async function criarTela(urlImagem){
    const container = document.getElementById('container') 

    let img = document.createElement('img')
    img.src = urlImagem

    container.appendChild(img)

}
async function carregarTela() {
    const raca = document.getElementById('nome').value //ESSA LINHA RECEBE O VALOR DO 
    const imagens = await buscarImagens(raca)//IMAGENS RECEBE O VALOR DA RACA
    imagens.forEach(criarTela)
}


 botaoPesquisar.addEventListener('click', carregarTela)
