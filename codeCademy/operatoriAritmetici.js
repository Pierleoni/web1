/* 
=======================
Operatori aritmentici
======================
Le operazioni aritmetiche di base risultano spesso utili durante la programmazione.

Un operatore è un carattere che esegue un’azione all’interno del nostro codice. JavaScript mette a disposizione diversi operatori aritmetici integrati, che consentono di effettuare calcoli matematici sui numeri. Tra questi troviamo i seguenti operatori, con i rispettivi simboli:

Somma: +

Sottrazione: -

Moltiplicazione: *

Divisione: /

Resto (modulo): %

I primi quattro funzionano esattamente come ci si aspetterebbe:

Somma utilizza il simbolo +

Sottrazione utilizza il simbolo -

Moltiplicazione utilizza il simbolo *

Divisione utilizza il simbolo /

L’operatore Remainder (%), invece, 
restituisce il resto di una divisione. 
Ad esempio, 11 % 3 restituisce 2, perché 11 diviso 3 dà come quoziente 3 e come resto 2.

console.log(3 + 4); // Prints 7
console.log(5 - 1); // Prints 4
console.log(4 * 2); // Prints 8
console.log(9 / 3); // Prints 3


Si noti che quando utilizziamo console.log(), 
il computer valuta l’espressione all’interno delle parentesi e ne stampa il risultato nella console. 
Se volessimo invece stampare i caratteri 3 + 4, dovremmo racchiuderli tra virgolette e stamparli come una stringa.

console.log(11 % 3); // Prints 2
console.log(12 % 3); // Prints 0


L’operatore remainder, chiamato talvolta modulo, restituisce il numero che rimane dopo che il valore a destra divide quello a sinistra il maggior numero di volte possibile senza superarlo. Ad esempio, 11 % 3 restituisce 2, perché 3 entra in 11 per tre volte, lasciando 2 come resto.
*/

// Nel console.log aggiungiamo 3.5 alla tua eta

console.log(27+3.5);

// Ora stampiamo l'anno corrente e sottriamo il numero 1969 per sapere quanti anni sono passati dall'allunaggio 
console.log(`Quanti anni sono passati dall'allunagio? ${2025-1969} anni`)

// Facciamo la divisione tra 65 e 240 nel console.log
console.log(65/240);


// Ora stampiamo la moltiplicazione tra 0.2708 per 100
console.log(0.2708*100);