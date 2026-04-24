/* 
==================================
Introduzioni alle variabili in JS
==================================
Nella programmazione, una variabile è un contenitore per un valore. 
Possiamo pensare alle variabili come piccoli contenitori di informazioni che risiedono nella memoria del computer. 
Le informazioni memorizzate nelle variabili, come un nome utente, un numero di conto o un saluto personalizzato, possono poi essere recuperate dalla memoria.

Le variabili offrono anche un modo per etichettare i dati con un nome descrittivo, in modo che i nostri programmi siano più facilmente comprensibili sia da chi li legge sia da noi stessi.

In breve, le variabili etichettano e memorizzano dati in memoria. Ci sono solo alcune operazioni principali che possiamo fare con le variabili:

Creare una variabile con un nome descrittivo.

Memorizzare o aggiornare le informazioni contenute in una variabile.

Fare riferimento o ottenere le informazioni memorizzate in una variabile.

È importante distinguere che le variabili non sono valori; esse contengono valori e li rappresentano tramite un nome. 
Osserva il diagramma con le caselle colorate: ogni casella rappresenta una variabile — il valore è rappresentato dal contenuto, mentre il nome è rappresentato dall’etichetta.

In questa lezione vedremo come usare le parole chiave var, let e const per creare variabili.

*/

/* 
==============================
Creare una variabile con var
==============================

Nella versione ES6 di JavaScript, rilasciata nel 2015, sono state introdotte molte novità. 
Una delle più importanti è stata l’introduzione di due nuove parole chiave, `let` e `const`, per creare, o dichiarare, variabili.

Prima di ES6, i programmatori potevano utilizzare soltanto la parola chiave `var` per dichiarare variabili.
var myName = 'Arya';
console.log(myName); // Output: Arya

Consideriamo l’esempio sopra:

1. `var`: abbreviazione di variable, è una parola chiave di JavaScript che crea, o dichiara, una nuova variabile.

2. `myName`: è il nome della variabile. 
    - Scrivere in questo modo con la maiuscola è una convenzione standard in JavaScript chiamata camel case. 
    - Nel camel case, le parole vengono unite in una sola; la prima parola è in minuscolo e ogni parola successiva inizia con la lettera maiuscola (es. camelCaseEverything).

3. `=`:  è l’operatore di assegnazione. 
    - Assegna il valore ('Arya') alla variabile (myName).

4.`'Arya'`:  è il valore assegnato (=) alla variabile `myName`. 
    - Possiamo anche dire che la variabile `myName` viene inizializzata con il valore 'Arya'.

5. Dopo che la variabile è stata dichiarata, il valore della stringa 'Arya' viene stampato nella console facendo riferimento al nome della variabile: `console.log(myName)`.

Ci sono alcune regole generali per la denominazione delle variabili:

    - I nomi delle variabili non possono iniziare con numeri.

    - I nomi delle variabili sono case sensitive, quindi myName e myname sarebbero due variabili diverse. È considerata cattiva pratica creare due variabili con lo stesso nome usando lettere maiuscole e minuscole differenti.

    - I nomi delle variabili non possono coincidere con le parole chiave. 
    Per un elenco completo delle parole chiave, consulta la documentazione MDN sulle keywords.

Nei prossimi esercizi, vedremo perché let e const di ES6 sono le parole chiave preferite da molti programmatori per dichiarare variabili. Tuttavia, poiché esiste ancora molto codice scritto prima di ES6, è utile conoscere la parola chiave var.

Per saperne di più su var e sulle particolarità associate, consulta la documentazione MDN su var.
*/
// Dichiariamo una variabile `favoriteFood` usando la keyword `var` e assegniamogli la stringa `'pizza' `.
var favoriteFood = 'pizza';

// Dichiariamo una variabile chiamata `numOfSlices` usando `var` e assegniamogli il valore `8`
var numOfSlices = 8; 

// Ora con due statement console.log() stampiamo i valori di questew due variabili

console.log(favoriteFood);
console.log(numOfSlices);



/* 
==============================
Creare una variabile con `let`
==============================
Come accennato nell’esercizio precedente, la parola chiave `let` è stata introdotta in ES6. 
La parola chiave `let` indica che la variabile può essere riassegnata a un valore diverso in un momento successivo. 
Diamo un’occhiata all’esempio:
let meal = 'Enchiladas';
console.log(meal); // Output: Enchiladas
meal = 'Burrito';
console.log(meal); // Output: Burrito

Un altro concetto da tenere presente è:
    1. quando si utilizza let (e anche var) 
    2. che è possibile dichiarare una variabile senza assegnarle un valore. 
In tal caso, la variabile verrà automaticamente inizializzata con il valore undefined:
let price;
console.log(price); // Output: undefined
price = 350;
console.log(price); // Output: 350

Si noti nell’esempio sopra:

!- Se non assegniamo un valore a una variabile dichiarata con la parola chiave let, essa avrà automaticamente il valore undefined.

- Possiamo riassegnare un nuovo valore alla variabile.

*/

// Creiamo una variabiale con changeMe con let e assegniamogli il valore `true`
let changeMe = true;

// Ora settiamo il valore di questa variabile a false e per controllare se l'assegnazione è andata a buon fine loggiamo la variabile
changeMe = false;
console.log(changeMe)


/* 
================================
Creare una variabile con `const`
================================
La parola chiave const è stata anch’essa introdotta in ES6 
?ed è l’abbreviazione del termine "constant". 
Proprio come con `var` e `let`, possiamo memorizzare qualsiasi valore in una variabile `const`. 
Il modo in cui dichiariamo una variabile `const` e le assegnamo un valore segue la stessa struttura di let e var. Diamo un’occhiata al seguente esempio:
const myName = 'Gilberto';
console.log(myName); // Output: Gilberto

!Tuttavia, una variabile const non può essere riassegnata, perché è costante. 
Se proviamo a riassegnare una variabile const, otterremo un TypeError.

!Le variabili costanti devono essere assegnate a un valore al momento della dichiarazione. 
?Se proviamo a dichiarare una variabile const senza assegnarle un valore, otterremo un SyntaxError.

Quando dobbiamo scegliere quale parola chiave usare, let o const, pensiamo a se la variabile dovrà essere riassegnata in seguito. Se è necessario riassegnarla, utilizziamo let; altrimenti, usiamo const.

*/

// Creiamo una costante chiamata entree e settiamola con la stringa 'Enchiladas'. 
const entree = 'Enchiladas';
// Loggiamo questa variabile
console.log(entree);
// Saint Thomas Law: riassegniamo un nuovo valore stringa a questa variabile
//entree = "Tacos"; // Output: `TypeError: Assignment to constant variable.`


/* 
=====================================
Operatori matematici di assegnazione
=====================================
Consideriamo come possiamo utilizzare variabili e operatori matematici per calcolare nuovi valori e assegnarli a una variabile. 
Osserva l’esempio qui sotto:
let w = 4;
w = w + 1;

console.log(w); // Output: 5

Nell’esempio precedente, 
1. abbiamo creato la variabile w e le abbiamo assegnato il numero 4. 
2. La riga successiva, w = w + 1, aumenta il valore di w da 4 a 5.

Un altro modo per riassegnare w dopo aver eseguito un’operazione matematica su di essa è utilizzare gli operatori di assegnazione matematica integrati. 
Possiamo riscrivere il codice sopra in questo modo:
let w = 4;
w += 1;

console.log(w); // Output: 5


Nel secondo esempio, abbiamo utilizzato l’operatore di assegnazione += per riassegnare w. 
Stiamo eseguendo l’operazione matematica dell’operatore + utilizzando il numero a destra e poi riassegnando a w il valore calcolato.

Abbiamo inoltre a disposizione altri operatori di assegnazione matematica:
    -=,
    `*=`, 
    /= — che funzionano in modo analogo.

let x = 20;
x -= 5; // Can be written as x = x - 5
console.log(x); // Output: 15

let y = 50;
y *= 2; // Can be written as y = y * 2
console.log(y); // Output: 100

let z = 8;
z /= 2; // Can be written as z = z / 2
console.log(z); // Output: 4

*/
let levelUp = 10;
let powerLevel = 9001;
let multiplyMe = 32;
let quarterMe = 1152;

// Usiamo l'operatore di assegnazione `+=` per incrementare il valore storato in levelUp di 5
levelUp+=5; 
console.log('The value of levelUp:', levelUp); 

// Usiamo l'operatore di assegnazione `-=` per decrementare il valore storato in powerLevel di 100.
powerLevel -=100; 
console.log('The value of powerLevel:', powerLevel); 

// Usiamo l'operatore `*=` per moltiplicare il valore storato in `multiplyMe` di `11`
multiplyMe *= 11;
console.log('The value of multiplyMe:', multiplyMe); 

// Usiamo l'operatore `/=` per dividere il valore di `quarteMe` di `4`
quarterMe /=4;
console.log('The value of quarterMe:', quarterMe);

/* 
========================================
L'operatore di incremento e decremento
=======================================

Altri operatori matematici di assegnazione sono: 
1. L'operatore di incrementazione (`++`): incrementa il valore di una variabile di una unità
2. L'operatore di decrementazione (`--`): decrementea il valore di una variabile di una unità

Es: 

let a = 10;
a++;
console.log(a); // Output: 11

let b = 20;
b--;
console.log(b); // Output: 19

Proprio come i precedenti operatori di assegnazione matematica (+=, -=, *=, /=), 
il valore della variabile viene aggiornato e assegnato come nuovo valore di quella variabile.
*/

// Incrementiamo il valore di `gainedDollar` di una unità
let gainedDollar = 3; 
gainedDollar++; 

// Decrementiamo il valore di lostDollar di una unità
let lostDollar = 50; 
lostDollar--;


/* 
=================================================
La concatenazione delle stringhe con le variabili
=================================================
Precedentemente abbiamo visto che usando l'operatore `+` possiamo concatenare più stringhe tra loro. 
Ovviamente possiamo anche concatenare le stringhe che sono salvate nelle variabili concatendando le variabili tra loro 
Es: 
let myPet = 'armadillo';
console.log('I own a pet ' + myPet + '.'); // Output: 'I own a pet armadillo.'

Nell’esempio sopra, abbiamo assegnato il valore `'armadillo'` alla variabile `myPet`. 
Nella seconda riga, l’operatore `+` viene utilizzato per unire tre stringhe: 
    `'I own a pet'`, il valore salvato in `myPet`, e `'.'`. 
Stampiamo il risultato di questa concatenazione nella console come:
`I own a pet armadillo.`

*/

// Dichiariamo una variabile `favoriteAnimal` e settiamo il valore con il nostro animale preferito

let favoriteAnimal = "Viscacha"; 
// Concateniamo la stringa `'My favorite animal:'` a questa variabile nel `console.log()` 
console.log('My favorite animal:' + favoriteAnimal)


/* 
===================================
interpolazione delle stringhe 
==================================

Nella versione ES6 di JavaScript possiamo inserire, o interpolare, variabili all’interno delle stringhe utilizzando i template literal. 
Osserviamo il seguente esempio in cui un template literal viene utilizzato per concatenare delle stringhe nel log:
const myPet = 'armadillo';
console.log(`I own a pet ${myPet}.`); // Output: I own a pet armadillo.

Osserviamo che:

1. Un template literal è racchiuso tra backtick ` (questo tasto si trova solitamente nella parte superiore della tastiera, a sinistra del tasto 1).

2. All'interno del template literal è presente un segnaposto, `${myPet}`. 
    Il valore di myPet viene inserito nel template literal.

Quando interpoliamo `I own a pet ${myPet}.`, 
    l’output prodotto è la stringa: `'I own a pet armadillo.'`

Uno dei principali vantaggi nell'utilizzo dei template literal è: 
    - la maggiore leggibilità del codice. 
Utilizzandoli, possiamo comprendere più facilmente quale sarà il risultato finale della stringa. 
Inoltre, non dobbiamo preoccuparci di effettuare l'escape delle virgolette doppie o singole.

*/

// Dichiariamo una varibile `myName` e assegnamogli un nome 
let myName = "Franco"; 

// Dichiariamo una variabile `myCity` e assegnamogli il nome di una città
let myCity = "Pizzo Calabro";

// Usiamo un `console.log()` per stampare l'interpolazione di queste due variabili in una frase.
console.log(`My name is ${myName}. My favorite city is ${myCity}`); 

/* 
=====================
L'operatore `typeof`
====================
Quando si scrive del codice, 
può essere utile tenere traccia dei tipi di dato delle variabili presenti in un programma. 
Se abbiamo la necessità di verificare il tipo di dato del valore contenuto in una variabile, 
possiamo utilizzare l’operatore `typeof`.

L’operatore `typeof`:
    !controlla il valore alla sua destra e restituisce una stringa che rappresenta il tipo di dato.

const unknown1 = 'foo';
console.log(typeof unknown1); // Output: string

const unknown2 = 10;
console.log(typeof unknown2); // Output: number

const unknown3 = true; 
console.log(typeof unknown3); // Output: boolean

*/

// Data questa stringa, usiamo il console.log() per stampare il tipo di dato di queta variabile
let newVariable = 'Playing around with typeof.';
console.log(typeof newVariable); 

// Riassegniamo a `newVariable` il valore `1`
newVariable = 1; 
// Riusiamo il `typeof` per stampare il tipo di dato salvato in questa variabile
console.log(typeof newVariable);
