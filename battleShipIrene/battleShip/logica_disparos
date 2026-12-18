
/*
=========================================================
BATTLESHIP - SHOOTING, TURNS AND VICTORY MODULE
=========================================================

MATRICES:

tableroJugador:
0 = Water
1 = Ship

tableroEnemigo:
0 = Water
1 = Ship

disparosJugador:
0 = Not shot
1 = Already shot

disparosEnemigo:
0 = Not shot
1 = Already shot


FLEETS:

flotaJugador = Array containing the player's ships.
flotaEnemiga = Array containing the enemy's ships.

Each ship must have:
- casillas: Array of occupied coordinates.
- impactos: Number of hits received.
- hundido: True if the ship has sunk.
*/


// =========================================================
// 1. GAME VARIABLES
// =========================================================

// Current turn: "jugador", "enemigo" or "fin"
let turno = "jugador";

// Number of successful hits
let impactosJugador = 0;
let impactosEnemigo = 0;

// Matrices used to register previous shots
let disparosJugador = crearMatrizDisparos();
let disparosEnemigo = crearMatrizDisparos();

// Adapt these IDs to match your HTML
let idTableroJugador = "tablero-jugador";
let idTableroEnemigo = "tablero-enemigo";


// =========================================================
// 2. CREATE THE SHOTS MATRIX
// =========================================================

/*function crearMatrizDisparos2() {

    let matriz = [];

    for (let i = 0; i < 10; i++) {

        let fila = [];

        for (let j = 0; j < 10; j++) {
            fila.push(0);
        }

        matriz.push(fila);
    }

    return matriz;
}*/


// =========================================================
// 3. SAVE THE COORDINATES OF EACH SHIP
// =========================================================

function guardarDatosBarco(barco, posiciones) {

    // Save the coordinates occupied by the ship
    barco.casillas = posiciones.map(pos => ({
        row: Number(pos.row),
        col: Number(pos.col)
    }));

    // Initialize the number of hits
    barco.impactos = 0;

    // The ship is not sunk when it is placed
    barco.hundido = false;
}


// =========================================================
// 4. FIND THE SHIP AT A GIVEN POSITION
// =========================================================

function buscarBarco(fila, columna, flota) {

    // Search through all ships in the fleet
    for (let i = 0; i < flota.length; i++) {

        let barco = flota[i];

        // Search through the coordinates of the current ship
        for (let j = 0; j < barco.casillas.length; j++) {

            let posicion = barco.casillas[j];

            // Check whether the coordinates match
            if (posicion.row === fila &&
                posicion.col === columna) {

                return barco;
            }
        }
    }

    // No ship was found at this position
    return null;
}


// =========================================================
// 5. UPDATE THE HTML AFTER A SHOT
// =========================================================

function actualizarDisparoHTML(idTablero, fila, columna, resultado) {

    // Find the HTML cell using its ID
    let celda = document.getElementById(
        `${idTablero}-${fila}-${columna}`
    );

    if (celda === null) {
        return;
    }

    // Remove the selection class
    celda.classList.remove("seleccionada");

    // Add the corresponding result class
    if (resultado === "tocado") {
        celda.classList.add("tocado");
    }

    if (resultado === "fallo") {
        celda.classList.add("fallo");
    }

    if (resultado === "hundido") {
        celda.classList.add("hundido");
    }
}


// =========================================================
// 6. MARK ALL THE CELLS OF A SUNK SHIP
// =========================================================

function marcarBarcoHundido(barco, idTablero) {

    // Visit every coordinate occupied by the ship
    barco.casillas.forEach(posicion => {

        // Mark every cell of the sunk ship
        actualizarDisparoHTML(
            idTablero,
            posicion.row,
            posicion.col,
            "hundido"
        );

    });
}


// =========================================================
// 7. PLAYER SHOOTING
// =========================================================

function dispararJugador(fila, columna) {

    // Check whether it is the player's turn
    if (turno !== "jugador") {
        return;
    }

    // Check whether the coordinates are valid
    if (fila < 0 || fila >= 10 ||
        columna < 0 || columna >= 10) {
        return;
    }

    // Check whether this cell has already been attacked
    if (disparosJugador[fila][columna] === 1) {
        mostrarMensaje("You have already shot this cell");
        return;
    }

    // Register the shot
    disparosJugador[fila][columna] = 1;

    // Check whether there is a ship in this position
    if (tableroEnemigo[fila][columna] === 1) {

        // Increase the player's hit counter
        impactosJugador++;

        // Find the ship that received the hit
        let barco = buscarBarco(
            fila,
            columna,
            flotaEnemiga
        );

        if (barco === null) {
            mostrarMensaje("Error: ship not found");
            return;
        }

        // Increase the number of hits received by this ship
        barco.impactos++;

        // Check whether all the ship's cells have been hit
        if (barco.impactos === barco.casillas.length) {

            barco.hundido = true;

            mostrarMensaje("You sank the " + barco.nombre);

            // Mark all the cells of the sunk ship
            marcarBarcoHundido(barco, idTableroEnemigo);

        } else {

            mostrarMensaje("Hit! You can shoot again");

            // Mark the current cell as hit
            actualizarDisparoHTML(
                idTableroEnemigo,
                fila,
                columna,
                "tocado"
            );
        }

        // Check whether the entire enemy fleet has been sunk
        if (comprobarVictoria(flotaEnemiga)) {

            mostrarMensaje("You win!");
            turno = "fin";
            return;
        }

        // The player keeps the turn after a successful hit

    } else {

        // Mark the cell as a miss
        actualizarDisparoHTML(
            idTableroEnemigo,
            fila,
            columna,
            "fallo"
        );

        mostrarMensaje("Miss! Enemy's turn");

        // Pass the turn to the enemy
        turno = "enemigo";

        // Start the enemy's turn
        dispararEnemigo();
    }
}


// =========================================================
// 8. ENEMY SHOOTING
// =========================================================

function dispararEnemigo() {

    // Check whether it is the enemy's turn
    if (turno !== "enemigo") {
        return;
    }

    let fila;
    let columna;
    let acertado;

    do {

        // Generate random coordinates
        do {

            fila = Math.floor(Math.random() * 10);
            columna = Math.floor(Math.random() * 10);

        // Find a cell that has not been attacked yet
        } while (disparosEnemigo[fila][columna] === 1);

        // Register the enemy's shot
        disparosEnemigo[fila][columna] = 1;

        // Check whether there is a ship in this position
        if (tableroJugador[fila][columna] === 1) {

            // Increase the enemy's hit counter
            impactosEnemigo++;

            acertado = true;

            // Find the ship that received the hit
            let barco = buscarBarco(
                fila,
                columna,
                flotaJugador
            );

            if (barco === null) {
                mostrarMensaje("Error: ship not found");
                turno = "fin";
                return;
            }

            // Increase the number of hits received by this ship
            barco.impactos++;

            // Check whether all the ship's cells have been hit
            if (barco.impactos === barco.casillas.length) {

                barco.hundido = true;

                mostrarMensaje(
                    "The enemy sank your " + barco.nombre
                );

                // Mark all the cells of the sunk ship
                marcarBarcoHundido(barco, idTableroJugador);

            } else {

                mostrarMensaje("Enemy hit! It shoots again");

                // Mark the current cell as hit
                actualizarDisparoHTML(
                    idTableroJugador,
                    fila,
                    columna,
                    "tocado"
                );
            }

            // Check whether the entire player's fleet has been sunk
            if (comprobarVictoria(flotaJugador)) {

                mostrarMensaje("You lose!");
                turno = "fin";
                return;
            }

        } else {

            // The enemy has missed
            acertado = false;

            actualizarDisparoHTML(
                idTableroJugador,
                fila,
                columna,
                "fallo"
            );

            mostrarMensaje("Enemy missed! Your turn");
        }

    // The enemy keeps shooting while it hits a ship
    } while (acertado);

    // Give the turn back to the player
    turno = "jugador";
}


// =========================================================
// 9. CHECK WHETHER THE FLEET HAS BEEN SUNK
// =========================================================

function comprobarVictoria(flota) {

    // Check whether every ship in the fleet has sunk
    for (let i = 0; i < flota.length; i++) {

        if (flota[i].hundido === false) {
            return false;
        }
    }

    return true;
}


// =========================================================
// 10. RESET THE SHOOTING DATA
// =========================================================

function reiniciarDisparos() {

    // Create new empty shots matrices
    disparosJugador = crearMatrizDisparos();
    disparosEnemigo = crearMatrizDisparos();

    // Reset hit counters
    impactosJugador = 0;
    impactosEnemigo = 0;

    // Reset the player's fleet
    for (let i = 0; i < flotaJugador.length; i++) {

        flotaJugador[i].impactos = 0;
        flotaJugador[i].hundido = false;
    }

    // Reset the enemy's fleet
    for (let i = 0; i < flotaEnemiga.length; i++) {

        flotaEnemiga[i].impactos = 0;
        flotaEnemiga[i].hundido = false;
    }

    // Set the player's turn
    turno = "jugador";
}
