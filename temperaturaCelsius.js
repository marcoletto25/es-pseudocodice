//GIORNO 1
// Carica il modulo readline per leggere l'input da terminale
const readline = require('readline');

// Crea un'interfaccia per leggere l'input dalla console
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Chiedi all'utente di inserire il numero di gradi Celsius
rl.question('Inserisci il numero di gradi Celsius da convertire: ', (gcInput) => {
  
  // Converte il valore di input in numero
  let gc = parseFloat(gcInput);
  
  // Calcola la temperatura in Fahrenheit
  let F = (gc * 9/5) + 32;
  
  // Mostra il risultato
  console.log(`${gc} gradi Celsius sono uguali a ${F} gradi Fahrenheit.`);
  
  // Chiudi l'interfaccia readline
  rl.close();
});