//GIORNO 4
// Importa il modulo 'readline' per l'input da terminale
const readline = require('readline');

// Crea l'interfaccia per la lettura
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Funzione principale per gestire l'intero processo
function cercaEContaNumero() {
  rl.question("Inserisci il numero di elementi (N): ", (inputN) => {
    const N = parseInt(inputN, 10);

    // Gestisce l'input non valido per N
    if (isNaN(N) || N <= 0) {
      console.log("Input non valido. Inserisci un numero intero positivo.");
      rl.close();
      return;
    }

    const array = [];
    let conteggio = 0;

    // Funzione ricorsiva per leggere gli elementi dell'array
    function leggiElemento() {
      if (conteggio < N) {
        rl.question(`Inserisci il numero ${conteggio + 1}/${N}: `, (inputNumero) => {
          const numero = parseFloat(inputNumero);

          if (isNaN(numero)) {
            console.log("Input non valido. Inserisci un numero.");
            leggiElemento();
          } else {
            array.push(numero);
            conteggio++;
            leggiElemento();
          }
        });
      } else {
        // Dopo aver letto tutti gli elementi, chiede il numero da cercare
        rl.question("\nInserisci il numero da cercare nell'array: ", (inputCercato) => {
          const numeroCercato = parseFloat(inputCercato);

          if (isNaN(numeroCercato)) {
            console.log("Input non valido. Inserisci un numero.");
          } else {
            // Conta le occorrenze del numero cercato
            let contatore = 0;
            for (let i = 0; i < array.length; i++) {
              if (array[i] === numeroCercato) {
                contatore++;
              }
            }

            // Stampa il risultato
            console.log(`\nIl numero ${numeroCercato} è stato trovato ${contatore} volte nell'array.`);
          }
          // Chiude l'interfaccia
          rl.close();
        });
      }
    }
    // Avvia la lettura
    leggiElemento();
  });
}

// Esegue la funzione principale
cercaEContaNumero();  