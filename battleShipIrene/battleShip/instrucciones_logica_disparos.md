PARTE 2. Instrucciones para adaptar el módulo a cada práctica
Paso 1. Comprobar las cuatro matrices
Todos los proyectos deben disponer de estas cuatro matrices de 10×10:
Matrix	Purpose	Values
tableroJugador	Stores the player's ships.	0 = Water, 1 = Ship
tableroEnemigo	Stores the enemy's ships.	0 = Water, 1 = Ship
disparosJugador	Stores the player's shots against the enemy.	0 = Not shot, 1 = Shot
disparosEnemigo	Stores the enemy's shots against the player.	0 = Not shot, 1 = Shot
Las dos primeras matrices ya las tienen de la fase de colocación. Las dos últimas las crea el módulo automáticamente.

No deben volver a declarar disparosJugador ni disparosEnemigo en su archivo principal.
Paso 2. Guardar las coordenadas de cada barco
Cuando colocan un barco, su función colocarBarco() devuelve las posiciones ocupadas:
const posiciones = colocarBarco(...);


En el bloque donde comprueban que la colocación es válida, deben añadir:
// Save the coordinates occupied by the ship
guardarDatosBarco(barcoSeleccionado, posiciones);


Por ejemplo:
if (posiciones.length > 0) {

    // Save the ship coordinates
    guardarDatosBarco(barcoSeleccionado, posiciones);

    // Update the board matrix and the HTML
    posiciones.forEach(pos => {

        matriz[pos.row][pos.col] = 1;

        const celda = document.getElementById(
            `${idTablero}-${pos.row}-${pos.col}`
        );

        celda.classList.add("seleccionada");
    });

    // Continue with the existing placement code
}


Esta función añade automáticamente tres propiedades al objeto del barco:
Property	Purpose
casillas	Stores the coordinates occupied by the ship.
impactos	Counts the hits received.
hundido	Indicates whether the ship has sunk.
No tienen que cambiar la estructura de sus matrices.
Paso 3. Guardar también las coordenadas de los barcos enemigos
La colocación aleatoria de los barcos enemigos debe utilizar el mismo sistema.

Cuando la función de colocación aleatoria obtenga las posiciones de un barco, deberá ejecutar:
guardarDatosBarco(barco, posiciones);


Al finalizar la colocación, deben existir estos dos arrays:
- flotaJugador: contains the player's ships.
- flotaEnemiga: contains the enemy's ships.
Si en su práctica utilizan otros nombres, deben cambiar las referencias correspondientes en el módulo.
Paso 4. Adaptar los identificadores de las casillas
El módulo busca las casillas mediante esta estructura:
`${idTablero}-${fila}-${columna}`


Por ejemplo, si el tablero del jugador tiene el identificador tablero-jugador, una casilla podría tener el ID:
tablero-jugador-2-3


Deben comprobar que sus IDs siguen esa estructura.

También deben adaptar estas dos variables al principio del módulo si sus tableros tienen otros identificadores:
let idTableroJugador = "tablero-jugador";
let idTableroEnemigo = "tablero-enemigo";


Paso 5. Conectar los eventos de disparo
En las casillas del tablero enemigo deben llamar a:
dispararJugador(fila, columna);


Por ejemplo, si utilizan data-row y data-column:
casilla.addEventListener("click", function() {

    const fila = Number(casilla.getAttribute("data-row"));
    const columna = Number(casilla.getAttribute("data-column"));

    dispararJugador(fila, columna);

});


El enemigo no necesita un evento de clic: el módulo selecciona automáticamente las coordenadas y ejecuta su disparo.
Paso 6. Adaptar los mensajes
El módulo utiliza una función llamada:
mostrarMensaje(texto);


Deben sustituirla por la función que ya tengan en su práctica o crearla si todavía no existe.

Por ejemplo:
function mostrarMensaje(texto) {
    mensaje.textContent = texto;
}


Paso 7. Añadir las clases CSS
El módulo utiliza estas tres clases para representar los resultados:
Class	Meaning
tocado	A ship has been hit.
fallo	The shot has hit water.
hundido	The entire ship has been sunk.
Deben comprobar que existen en su CSS y que corresponden con los nombres utilizados en su práctica.
Paso 8. Reiniciar los datos de combate
Cuando comienza una partida nueva, después de colocar ambas flotas, deben ejecutar:
reiniciarDisparos();


Esta función reinicia las matrices de disparos, los impactos, el estado de los barcos y el turno.

También deben limpiar las clases visuales de los disparos anteriores al reiniciar los tableros.