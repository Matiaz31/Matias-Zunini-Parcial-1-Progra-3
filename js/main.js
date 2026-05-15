window.addEventListener("load", inicializar);
let historial = [];
let paginaActual = -1;

function $(id){
    return document.getElementById(id);
}

function inicializar(){
    $("siguiente").addEventListener("click", paginaSiguiente);
    $("anterior").addEventListener("click",paginaAnterior);
    cargarCartas();
}

async function cargarCartas(){
    let response = await fetch("https://deckofcardsapi.com/api/deck/new/draw/?count=6");

    let data = await response.json();
    let pagina = [];
    data.cards.forEach((card) => {
        let carta = new Carta(
            card.code,
            card.value,
            card.suit,
            card.image
        );
        pagina.push(carta);
    });
    historial.push(pagina);
    paginaActual++;
    renderizarCartas();
}

function renderizarCartas(){
    let divCartas = $("cartas");
    divCartas.innerHTML = "";

    historial[paginaActual].forEach((carta) => {
        let htmlCarta = carta.createHtmlElement();
        divCartas.appendChild(htmlCarta);
    });
}

function paginaSiguiente(){
    cargarCartas();
}

function paginaAnterior(){
    if(paginaActual > 0){
        paginaActual--;
        renderizarCartas();
    }
}