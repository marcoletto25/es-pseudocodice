//GIORNO 4
// Importa il modulo 'readline' per l'input da riga di comando
const readline = require('readline');

// Crea l'interfaccia per la lettura
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const array = [];
let indice = 0;
const dimensioneArray = 10;

// Funzione ricorsiva per leggere i numeri
function leggiNumero() {
  // Controlla se abbiamo letto tutti i numeri
  if (indice < dimensioneArray) {
    rl.question(`Inserisci il numero ${indice + 1}/${dimensioneArray}: `, (input) => {
      const numero = parseFloat(input);
      if (isNaN(numero)) {
        console.log("Input non valido. Inserisci un numero.");
      } else {
        array[indice] = numero;
        indice++;
      }
      leggiNumero(); // Chiamata ricorsiva per il prossimo numero
    });
  } else {
    // Dopo aver letto tutti i numeri, chiude l'interfaccia
    rl.close();

    // Stampa l'intestazione
    console.log("\nNumeri al contrario:");

    // Stampa l'array in ordine inverso
    for (let i = array.length - 1; i >= 0; i--) {
      console.log(array[i]);
    }
  }
}

// Avvia la lettura del primo numero
leggiNumero();