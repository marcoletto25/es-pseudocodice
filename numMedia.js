//GIORNO 3
// Importa il modulo 'readline'
const readline = require('readline');

// Crea un'interfaccia per la lettura dell'input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let somma = 0;
let conteggio = 0;

// Funzione per chiedere un numero e processarlo
function chiediNumero() {
  rl.question("Inserisci un numero (o 0 per terminare): ", (input) => {
    const numero = parseFloat(input);

    if (numero === 0) {
      // Condizione di uscita
      rl.close();
      if (conteggio > 0) {
        const media = somma / conteggio;
        console.log(`La somma dei numeri è: ${somma}`);
        console.log(`Il conteggio dei numeri è: ${conteggio}`);
        console.log(`La media dei numeri inseriti è: ${media.toFixed(2)}`);
      } else {
        console.log("Nessun numero inserito. Impossibile calcolare la media.");
      }
    } else if (isNaN(numero)) {
      console.log("Input non valido. Inserisci un numero.");
      chiediNumero();
    } else {
      // Aggiunge il numero alla somma e incrementa il conteggio
      somma += numero;
      conteggio += 1;
      chiediNumero(); // Richiama la funzione per chiedere il prossimo numero
    }
  });
}

// Avvia il processo
chiediNumero();