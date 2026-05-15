window.addEventListener("load", inicializar);

let cartas = [];
const VALORES = {"ACE": 14,"KING": 13,"QUEEN": 12,"JACK": 11};

function $(id){
    return document.getElementById(id);
}

function inicializar(){
    let cartasGuardadas = localStorage.getItem("cartas");

    if(cartasGuardadas != null){
        cartasGuardadas = JSON.parse(cartasGuardadas);

        cartasGuardadas.forEach((cartaJson) => {
            let carta = Carta.createFromJsonString(JSON.stringify(cartaJson));
            cartas.push(carta);
        });
        renderizarCartas();
    }

    $("ordenValor").addEventListener("click", ordenarValue);
    $("ordenPalo").addEventListener("click", ordenarSuit);
}

function renderizarCartas(){
    let divCartas = $("cartas");
    divCartas.innerHTML = "";

    cartas.forEach((carta) => {
        let htmlCarta = carta.createHtmlElement();
        divCartas.appendChild(htmlCarta);
    });
}

function ordenarValue(){
    cartas.sort((a, b) => {
        let valorA = VALORES[a.value] || parseInt(a.value);
        let valorB = VALORES[b.value] || parseInt(b.value);
        return valorA - valorB;
    });
    renderizarCartas();
}

function ordenarSuit(){
    cartas.sort((a, b) => {
        let valorA = VALORES[a.value] || parseInt(a.value);
        let valorB = VALORES[b.value] || parseInt(b.value);
        return valorA - valorB;
    });
    cartas.sort((a, b) => a.suit.localeCompare(b.suit));

    renderizarCartas();
}