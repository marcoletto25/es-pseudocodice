//GIORNO 3
// Importa il modulo 'readline'
const readline = require('readline');

// Crea un'interfaccia per la lettura dell'input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Chiede all'utente di inserire un numero
rl.question("Inserisci un numero intero per calcolare il fattoriale: ", (numeroInput) => {
  // Converte l'input da stringa a numero intero
  const numero = parseInt(numeroInput, 10);

  // Inizializza la variabile per il risultato del fattoriale
  let fattoriale = 1;

  // Controlla se il numero è negativo o non un numero valido
  if (isNaN(numero) || numero < 0) {
    console.log("Input non valido. Inserisci un numero intero non negativo.");
  } else {
    // Calcola il fattoriale usando un ciclo for
    for (let i = 1; i <= numero; i++) {
      fattoriale *= i;
    }
    // Stampa il risultato
    console.log(`Il fattoriale di ${numero} è ${fattoriale}`);
  }

  // Chiude l'interfaccia
  rl.close();
});