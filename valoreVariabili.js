//GIORNO 1 
// Inizializza le variabili
let Q = 5;
let B = 9;
let C = null;  // C inizialmente è vuota

// Mostra i valori iniziali
console.log("Valore iniziale di Q:", Q);
console.log("Valore iniziale di B:", B);
console.log("Valore iniziale di C:", C);

// Sposta il valore di Q in C
C = Q;
console.log("Valore di C dopo il primo spostamento (Q in C):", C);

// Sposta il valore di B in Q
Q = B;
console.log("Valore di Q dopo il secondo spostamento (B in Q):", Q);

// Sposta il valore di C in B
B = C;
console.log("Valore di B dopo il terzo spostamento (C in B):", B);