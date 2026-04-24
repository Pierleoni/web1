/* 
=================
Oggetti Built-in
=================
Oltre a console, esistono altri oggetti integrati in JavaScript. 
In seguito costruiremo i nostri oggetti, ma per ora questi oggetti già presenti offrono molte funzionalità utili.

Ad esempio, se volessimo eseguire operazioni matematiche più complesse rispetto all’aritmetica di base, JavaScript mette a disposizione l’oggetto integrato Math.

!La cosa interessante degli oggetti è che possiedono dei metodi! 
Vediamo come chiamare il metodo .random() sull’oggetto integrato Math:

console.log(Math.random()); // Prints a random number between 0 and 1


Nell’esempio precedente, abbiamo chiamato il metodo .random() aggiungendo al nome dell’oggetto l’operatore punto, il nome del metodo e le parentesi tonde di apertura e chiusura. 
Questo metodo restituisce un numero casuale compreso tra 0 (inclusivo) e 1 (esclusivo).

Per generare un numero casuale tra 0 e 50, potremmo moltiplicare questo risultato per 50, in questo modo:
Math.random() * 50;

L’esempio precedente produrrà probabilmente un numero decimale. 
Per assicurarci che il risultato sia un numero intero, possiamo sfruttare un altro metodo utile dell’oggetto Math, ovvero Math.floor().

Math.floor() prende un numero decimale e lo arrotonda per difetto al numero intero più vicino. 
Può essere utilizzato, ad esempio, per arrotondare per difetto un numero casuale in questo modo:

Math.floor(Math.random() * 50);

In questo caso:

- Math.random() genera un numero casuale compreso tra 0 e 1.

- Successivamente moltiplichiamo quel numero per 50, 
    ottenendo così un valore compreso tra 0 e 50.

- Infine, Math.floor() arrotonda il numero per difetto al numero intero più vicino.

Se volessimo visualizzare il numero nella console, dovremmo comunque utilizzare un’istruzione console.log():
console.log(Math.floor(Math.random() * 50)); // Prints a random whole number between 0 and 50

Per vedere tutte le proprietà e metodi sull'oggetto `Math`, vedi la documentazione (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)
*/

// Nel console.log(), creiamo un numero random con Math.random(), dopo moltiplichiamo per 100
console.log(Math.random()*100);

// Usiamo, in un altro statement console.log(), usiamo il metodo `Math.floor()` per rendere il risultato un numero intero.
// Mettiamo il codice esistente `Math.random() * 100` dentro le parentesi del `Math.floor()`
console.log(Math.floor(Math.random()*100));

// Ora, dato il float 43.8,  usiamo un metodo per ritornare il più piccolo numero intero maggiore o uguale al numero dato
console.log(Math.ceil(43.8));

// Ora, dato l'integer 2017, usiamo un metodo built-in per vedere se questo numero è istanza dell'oggetto integer
console.log(Number.isInteger(2017)); // Questo metodo ritorna un booleano
