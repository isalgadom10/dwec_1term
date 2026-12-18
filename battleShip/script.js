//importar una api
import { fetchJoke } from './api.js';

//coger los elementos del DOM necesarios
const mensaje = document.getElementById("mensaje");
const barcosColocados = document.getElementById("barcos-colocados");
const disparosRealizados = document.getElementById("disparos-realizados");
const nuevoJuego = document.getElementById("nuevo-juego");
const selectorBarco = document.getElementById("selector-barco");
const botonHorizontal = document.getElementById("horizontal");
const botonVertical = document.getElementById("vertical");
const botonEmpezar = document.getElementById("empezarPartida");

//variables de estado globales
let casillaSeleccionada = "";
let barcoSeleccionado = "";
let disparos = 0;
let colocados = 0;
let orientacion = "h";
let turno = "jugador";

//tableros
let tablaJugador = [];
let tablaEnemiga = [];

let disparosJugador = [];
let disparosEnemigos = [];

//barcos
const barcos = {
    carrier: {ship: "Carrier", length: 5, placed: false, casillas: [], impactos: 0, hundido: false},
    battleship: {ship: "Battleship", length: 4, placed: false, casillas: [], impactos: 0, hundido: false},
    destroyer: {ship: "Destroyer", length: 3, placed: false, casillas: [], impactos: 0, hundido: false},
    submarine: {ship: "Submarine", length: 3, placed: false, casillas: [], impactos: 0, hundido: false},
    patrolBoat: {ship: "Patrol Boat", length: 2, placed: false, casillas: [], impactos: 0, hundido: false}
};
//clonar barcos
const barcosEnemigos = structuredClone(barcos);

selectorBarco.addEventListener("change", () => {
    const valorBarco = selectorBarco.value;
    const barco = barcos[valorBarco];
    
    if (!barco) {
        barcoSeleccionado = "";
        mensaje.textContent = "Select a valid ship";
        return;
    } else if (barco.placed) {
        barcoSeleccionado = "";
        mensaje.textContent = `${barco.ship} has already been selected`;
        return;
    }
    
    barcoSeleccionado = barco;
    mensaje.textContent = `You have selected ${barco.ship}`;
});

botonEmpezar.addEventListener("click", () => {
    
});

//funciones
const colocarBarco = (longitud, row, column, orientation, matriz) => {
    let casillasOcupadas = [];
    
    const filaInicial = parseInt(row);
    const columnaInicial = parseInt(column);

    for (let i = 0; i < longitud; i++) {
        let fila = orientation === "v" ? filaInicial + i : filaInicial;
        let columna = orientation === "h" ? columnaInicial + i : columnaInicial;

        if (fila < 0 || fila >= 10 || columna < 0 || columna >= 10) {
            mensaje.textContent = "The ship cannot be placed, it extends beyond the board";
            return [];
        } else if (matriz[fila][columna] === 1) {
            mensaje.textContent = "Cannot overlap ships! Choose another position";
            return [];
        } else {
            casillasOcupadas.push({row: fila, col: columna});
        }
    }
    return casillasOcupadas;
};

const colocarFlotaEnemiga = () => {
    Object.values(barcosEnemigos).forEach(barco => {
        while (!barco.placed) {
            const orientacionAleatoria = Math.random() < 0.5 ? "h" : "v";
            const filaAleatoria = Math.floor(Math.random() * 10);
            const columnaAleatoria = Math.floor(Math.random() * 10);

            const posicionesEnemigas = colocarBarco(barco.length, filaAleatoria, columnaAleatoria, orientacionAleatoria, tablaEnemiga);

            if (posicionesEnemigas.length > 0) {
                posicionesEnemigas.forEach(pos => {
                    tablaEnemiga[pos.row][pos.col] = 1;
                    const celda = document.getElementById(`tablero-enemigo-${pos.row}-${pos.col}`);
                    celda.classList.add("seleccionada");
                });
                barco.placed = true;
                barco.casillas = posicionesEnemigas;
            }
        }
    });
    console.log(barcosEnemigos);
}

const crearTablero = (idTablero, matriz) => {
    const tablero = document.getElementById(idTablero);
    for (let i = 0; i < 10; i++) {
        const fila = [];
        for (let j = 0; j < 10; j++) {
            fila.push(0);
            const casillaUnica = document.createElement("div");
            casillaUnica.classList.add("casilla");
            casillaUnica.id = `${idTablero}-${i}-${j}`;
            casillaUnica.setAttribute("data-row", i);
            casillaUnica.setAttribute("data-column", j);
            tablero.appendChild(casillaUnica);
            
            casillaUnica.addEventListener('click', () => {
                if (idTablero === "tablero-jugador") {
                
                    if (!barcoSeleccionado) {
                        mensaje.textContent = "You must select a ship first";
                        return;
                    }

                    casillaSeleccionada = casillaUnica;

                    const posiciones = colocarBarco(barcoSeleccionado.length, casillaSeleccionada.getAttribute("data-row"), casillaSeleccionada.getAttribute("data-column"), orientacion, matriz);

                    if (posiciones.length > 0) {
                        posiciones.forEach( pos => {
                            matriz[pos.row][pos.col] = 1;
                            const celda = document.getElementById(`${idTablero}-${pos.row}-${pos.col}`);
                            celda.classList.add("seleccionada");
                        });

                        const opcionSelecionada = selectorBarco.querySelector(`option[value="${selectorBarco.value}"]`);
                        if (opcionSelecionada) {
                            opcionSelecionada.disabled = true;
                        }
                        
                        barcoSeleccionado.casillas = posiciones;
                        barcoSeleccionado.placed = true;
                        barcoSeleccionado = "";
                        selectorBarco.value = "";
                        colocados++;
                        actualizarInformacion();
                        mensaje.textContent = "Ship placed!";
                    }
                }

                if (idTablero === "tablero-enemigo") {
                    /*casillaSeleccionada = casillaUnica;
                    const partesId = casillaUnica.id.split("-");
                    const fila = parseInt(partesId[2]);
                    const columna = parseInt(partesId[3]);*/
                }
            });            
        }
        matriz.push(fila);
    }
    console.log(barcos);
    return tablero;
};

const mostrarTablero = (tab) => {
    let fila = "";
    for (let i = 0; i < tab.length; i++) {
        for (let j = 0; j < tab[i].length; j++) {
            fila += tab[i][j] + " ";
        }
        fila += "\n";
    }
    console.log(fila);
};

const contarCasillasOcupadas = (tablero) => {
    let ocupadas = 0;
    
    for (let i = 0; i < tablero.length; i++) {
        for (let j = 0; j < tablero[i].length; j++) {
            if (tablero[i][j] === 1) {
                ocupadas++;
            }
        }
    }
    return ocupadas;
};

const mostrarMensaje = (texto) => {
    mensaje.textContent = texto;
};

const actualizarInformacion = () => {
    disparosRealizados.textContent = disparos;
    barcosColocados.textContent = colocados;
};

const crearMatrizDisparos = () => {
    const matriz = [];
    for (let i = 0; i < 10; i++) {
        const fila = [];
        for (let j = 0; j < 10; j++) {
            fila.push(0);
        }
        matriz.push(fila);
    }
    return matriz;
};
//mostrar una api
const showJokes = () => {
    const jokes = document.createElement("p");
    jokes.classList.add("mensaje");
    jokes.id = "jokesChuckNorris";
    mensaje.after(jokes);
    fetchJoke(jokes);
    const phraseJoke = jokes.value;
    const trimmedJokes = phraseJoke;
    //crear array para guardar las frases del localestorage de la api
    let jokesArray = JSON.parse(localStorage.getItem("localJakes")) || [];

    jokesArray.push(trimmedJokes);
    localStorage.setItem("localJakes", JSON.stringify(jokesArray));
}

//crear matrices de disparos
disparosJugador = crearMatrizDisparos();
disparosEnemigos = crearMatrizDisparos();

//lamar a las funciones para crear los tableros
crearTablero("tablero-jugador", tablaJugador);
crearTablero("tablero-enemigo", tablaEnemiga);
colocarFlotaEnemiga();

//añadir eventos en los botones
botonHorizontal.addEventListener("click", () => {
    botonHorizontal.classList.add("activo");
    botonVertical.classList.remove("activo");
    mostrarMensaje("Orientation horizontal");
    orientacion = "h";
});

botonVertical.addEventListener("click", () => {
    botonVertical.classList.add("activo");
    botonHorizontal.classList.remove("activo");
    mostrarMensaje("Orientation vertical");
    orientacion = "v";
});

//crearBarcos(barcos);
//llamar a la funcion donde se crea un p para mostrar los jokes
showJokes();