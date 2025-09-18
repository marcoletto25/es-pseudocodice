//GIORNO 4
// Importa il modulo 'readline'
const readline = require('readline');

// Crea l'interfaccia per la lettura
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Funzione principale che gestisce l'intero processo
function trovaMinMax() {
  rl.question("Inserisci il numero di elementi (N): ", (inputN) => {
    const N = parseInt(inputN, 10);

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
            leggiElemento(); // Richiama per lo stesso elemento
          } else {
            array[conteggio] = numero;
            conteggio++;
            leggiElemento(); // Passa al prossimo elemento
          }
        });
      } else {
        // Dopo aver letto tutti i numeri, chiude l'interfaccia
        rl.close();

        // Inizializza min e max con il primo elemento dell'array
        let min = array[0];
        let max = array[0];

        // Scorre l'array a partire dal secondo elemento per trovare min e max
        for (let i = 1; i < N; i++) {
          if (array[i] < min) {
            min = array[i];
          }
          if (array[i] > max) {
            max = array[i];
          }
        }

        // Stampa i risultati
        console.log(`\nIl valore massimo è: ${max}`);
        console.log(`Il valore minimo è: ${min}`);
      }
    }
    // Avvia la lettura
    leggiElemento();
  });
}

// Avvia il programma
trovaMinMax();