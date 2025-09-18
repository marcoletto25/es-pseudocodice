//GIORNO 2
// Importa il modulo 'readline'
const readline = require('readline');

// Crea un'interfaccia per leggere l'input da riga di comando
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Chiede all'utente di inserire il primo numero
rl.question("Inserire il primo numero: ", (a) => {
  // Chiede di inserire il secondo numero
  rl.question("Inserire il secondo numero: ", (b) => {
    // Chiede di inserire il terzo numero
    rl.question("Inserire il terzo numero: ", (c) => {
      // Chiude l'interfaccia dopo aver raccolto tutti gli input
      rl.close();

      // Ora puoi usare le variabili 'a', 'b', e 'c'
      console.log(`Hai inserito i numeri: ${a}, ${b}, ${c}`);

      // Esempio: calcola la somma
      const somma = parseFloat(a) + parseFloat(b) + parseFloat(c);
      console.log(`La somma dei numeri è: ${somma}`);
    });
  });
});