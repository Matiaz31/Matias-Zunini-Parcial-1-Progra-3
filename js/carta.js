class Carta{
    constructor(code, value, suit, imagen){
        this.code = code;
        this.value = value;
        this.suit = suit;
        this.imagen = imagen;
    }

    toJsonString(){
        return JSON.stringify(this);
    }

    static createFromJsonString(json){
        let objeto = JSON.parse(json);

        return new Carta(
            objeto.code,
            objeto.value,
            objeto.suit,
            objeto.imagen
        );
    }

    static guardarCarta(carta){
        let cartasGuardadas = localStorage.getItem("cartas");

        if(cartasGuardadas == null){
            cartasGuardadas = [];
        }
        else{
            cartasGuardadas = JSON.parse(cartasGuardadas);
        }
        
        let existe = cartasGuardadas.some((cartaGuardada) => cartaGuardada.code === carta.code);

        if(!existe){
            cartasGuardadas.push(carta);

            localStorage.setItem(
                "cartas",
                JSON.stringify(cartasGuardadas)
            );
        }
    }

    createHtmlElement(){
        let div = document.createElement("div");

        let titulo = document.createElement("h2");
        titulo.textContent = this.code;

        let link = document.createElement("a");
        link.href = this.imagen;
        link.target = "_blank";

        let imagen = document.createElement("img");
        imagen.src = this.imagen;

        link.appendChild(imagen);

        let suit = document.createElement("p");
        suit.textContent = this.suit;

        let value = document.createElement("p");
        value.textContent = this.value;

        let btnGuardar = document.createElement("button");
        btnGuardar.textContent = "Guardar";

        btnGuardar.addEventListener("click",() => Carta.guardarCarta(this));

        div.appendChild(titulo);
        div.appendChild(link);
        div.appendChild(suit);
        div.appendChild(value);
        div.appendChild(btnGuardar);
        return div;
    }
}