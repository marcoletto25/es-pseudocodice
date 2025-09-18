//GIORNO 1
// Carica il modulo readline per leggere l'input da terminale
const readline = require('readline');

// Crea un'interfaccia per leggere l'input dalla console
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Chiedi all'utente di inserire la base
rl.question('Dimmi la base: ', (baseInput) => {
  // Chiedi all'utente di inserire l'altezza
  rl.question('Dimmi l\'altezza: ', (altezzaInput) => {
    
    // Converti i valori di input in numeri
    let base = parseFloat(baseInput);
    let altezza = parseFloat(altezzaInput);
    
    // Calcola l'area (area = base * altezza / 2 per un triangolo)
    let area = (base * altezza) / 2;
    
    // Mostra il risultato
    console.log("Area:", area);
    
    // Chiudi l'interfaccia readline
    rl.close();
  });
});