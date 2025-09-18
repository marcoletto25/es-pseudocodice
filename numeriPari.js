//GIORNO 3
// Importa il modulo 'readline' per gestire l'input da terminale
const readline = require('readline');

// Crea un'interfaccia per leggere e scrivere sul terminale
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Chiede all'utente di inserire un numero
rl.question("Inserisci un numero intero (N) per calcolare la somma dei primi N numeri pari: ", (input) => {
  // Converte l'input da stringa a numero intero
  const N = parseInt(input, 10);

  // Inizializza la variabile 'somma' a 0
  let somma = 0;

  // Controlla se l'input è un numero valido
  if (isNaN(N) || N <= 0) {
    console.log("Input non valido. Per favore, inserisci un numero intero positivo.");
  } else {
    // Itera da 1 a N per calcolare la somma dei primi N numeri pari
    for (let i = 1; i <= N; i++) {
      // Calcola il numero pari corrente
      const numeroPari = i * 2;
      // Aggiunge il numero pari alla somma totale
      somma += numeroPari;
    }

    // Stampa il risultato finale
    console.log(`La somma dei primi ${N} numeri pari è: ${somma}`);
  }

  // Chiude l'interfaccia
  rl.close();
});