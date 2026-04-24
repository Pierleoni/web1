/* 
==================================
Arrays
===========================
L’organizzazione e l’archiviazione dei dati è un concetto fondamentale della programmazione.

Un modo con cui organizziamo i dati nella vita reale è creando delle liste. 
Eccone un esempio:

Buoni propositi per il nuovo anno:

Tenere un diario

Seguire un corso di falconeria

Imparare a fare giocoleria

Ora scriviamo questa lista in JavaScript, come array:

let newYearsResolutions = ['Keep a journal', 'Take a falconry class', 'Learn to juggle'];


Gli array sono il modo in cui JavaScript crea liste. 
Gli array possono contenere qualsiasi tipo di dato (incluse stringhe, numeri e valori booleani). 
Come le liste, gli array sono ordinati, il che significa che ogni elemento possiede una posizione numerata.

Ecco un array dei concetti che verranno trattati:

let concepts = ['creating arrays', 'array structures', 'array manipulation'];


Al termine di questa lezione, avrà acquisito un ulteriore strumento che la aiuterà a gestire insiemi di dati.



*/

let newYearsResolutions = ['Keep a journal', 'Take a falconry class', 'Learn to juggle'];

console.log(newYearsResolutions);


/* 
=================
Creare un array
=================
Un modo per creare un array è usare un array literal (letterale di array). 
Un array literal crea un array racchiudendo gli elementi tra parentesi quadre []. 
Ricorda dall’esercizio precedente che gli array possono contenere qualsiasi tipo di dato: possiamo avere un array che contiene tutti elementi dello stesso tipo oppure un array con tipi di dati diversi.

Immagina un array JavaScript come questo: 
    - è racchiuso tra parentesi quadre e contiene tre elementi distinti: una stringa 'element example', un numero 10 e un valore booleano true. 
    Ogni elemento è separato da una virgola.

Analizziamo meglio la sintassi dell’esempio di array:

L’array è rappresentato dalle parentesi quadre [] 
e dal contenuto al loro interno.

Ogni elemento dentro l’array si chiama element.

Gli elementi sono separati da una virgola.

Nell’esempio ci sono tre elementi diversi.

Ogni elemento può essere di un tipo di dato differente.

Possiamo anche salvare un array in una variabile. Ad esempio:

let newYearsResolutions = ['Keep a journal', 'Take a falconry cl

*/

const hobbies = ["Mangiare", "dormire", "Bere"];
console.log(hobbies);

/* 
=======================
Accedere agli elementi
=======================
Ogni elemento in un array ha una posizione numerata chiamata indice. 
Possiamo accedere ai singoli elementi usando il loro indice, 
in modo simile a come faremmo in una lista, 
basandoci sulla posizione dell’elemento.

Gli array in JavaScript sono zero-indexed: 
- cioè la numerazione degli indici parte da 0 e non da 1. 
Quindi, il primo elemento di un array si trova sempre alla posizione 0.

Ad esempio, consideriamo questo array:
let cities = ['New York', 'Beijing', 'Nairobi'];

- cities è un array con tre elementi: 
    1. 'New York', 
    2. 'Beijing', 
    3. 'Nairobi'.

Usiamo la notazione a parentesi [], 
mettendo l’indice dopo il nome dell’array per accedere a un elemento.

cities[0] accederà all’elemento all’indice 0 dell’array cities. 
Possiamo pensare a cities[0] come allo spazio di memoria che contiene la stringa 'New York'.

Allo stesso modo, possiamo accedere ai singoli caratteri di una stringa usando la notazione a parentesi e l’indice. Ad esempio:

const hello = 'Hello World';
console.log(hello[6]);
/ Output: W


La console mostrerà W perché è il carattere che si trova all’indice 6 della stringa.
*/

// Creare una varibile con valore che punta al primo indice di questa lista

const famousSayings = ['Fortune favors the brave.', 'A joke is a very serious thing.', 'Where there is love there is life.'];

const listItem = famousSayings[0]; 
console.log(listItem);
// Ora stampiamo il terzo elemento dell'array
console.log(famousSayings[2]);
// Cosa succede se loggiamo un indice insesistente? 
console.log(famousSayings[3]); //Output: undefined


/* 
========================
Aggiornare gli elementi
========================

Nell’esercizio precedente, 
abbiamo imparato come accedere agli elementi di un array o di una stringa usando un indice. 
Una volta che possiamo accedere a un elemento in un array, possiamo anche modificarne il valore.

Ad esempio:

let seasons = ['Winter', 'Spring', 'Summer', 'Fall'];

seasons[3] = 'Autumn';
console.log(seasons); 
/ Output: ['Winter', 'Spring', 'Summer', 'Autumn']


Nell’esempio sopra, l’array seasons conteneva i nomi delle quattro stagioni.

Tuttavia, abbiamo deciso che preferiamo usare 'Autumn' invece di 'Fall'.

Questa riga — seasons[3] = 'Autumn'; — aggiorna l’elemento all’indice 3 dell’array seasons, sostituendo 'Fall' con 'Autumn'.

*/
let groceryList = ['bread', 'tomatoes', 'milk'];

groceryList[1] = 'avocados';



/* 
===========================
Array con let e const
===========================
Ricorda che possiamo dichiarare variabili sia con le parole chiave let che const. 
Le variabili dichiarate con let possono essere riassegnate.

Le variabili dichiarate con la parola chiave const non possono essere riassegnate. 
Tuttavia, gli elementi di un array dichiarato con const rimangono mutabili. 
Questo significa che possiamo modificare il contenuto di un array const, ma non possiamo riassegnare un nuovo array o un valore diverso.

Le istruzioni che seguono illustreranno questo concetto più chiaramente. 
Durante l’esecuzione dei passaggi, presta attenzione alle somiglianze e differenze tra gli array condiments e utensils.

*/
let condiments = ['Ketchup', 'Mustard', 'Soy Sauce', 'Sriracha'];

condiments[0] = 'Mayo';
console.log(condiments);
condiments = ['Mayo'];
console.log(condiments);

const utensils = ['Fork', 'Knife', 'Chopsticks', 'Spork'];

utensils[3] = 'Spoon'; 
console.log(utensils);



/* 
================================
La proprietà length
================================

Una delle proprietà incorporate di un array è length, 
che restituisce il numero di elementi presenti nell’array. 
Accediamo alla proprietà .length nello stesso modo in cui facciamo con le stringhe. 
Guarda l’esempio qui sotto:

const newYearsResolutions = ['Keep a journal', 'Take a falconry class'];

console.log(newYearsResolutions.length);
/ Output: 2


Nell’esempio sopra, utilizziamo newYearsResolutions.length per registrare il risultato nella console seguendo questi passaggi:

    Usiamo la notazione a punto, concatenando un punto con il nome della proprietà all’array, per accedere alla proprietà length dell’array newYearsResolutions.

    Poi registriamo nella console la lunghezza dell’array newYearsResolutions.

    Poiché newYearsResolutions contiene due elementi, il valore 2 verrà mostrato nella console.



Quando vogliamo conoscere il numero di elementi in un array, possiamo accedere alla proprietà .length.


*/
const objectives = ['Learn a new language', 'Read 52 books', 'Run a marathon'];

console.log(objectives.length);



/* 
============================
Il metodo .push()
==========================

Impariamo alcuni metodi integrati di JavaScript che rendono più semplice lavorare con gli array. 
Questi metodi vengono chiamati specificamente sugli array per svolgere compiti comuni, come aggiungere o rimuovere elementi, in modo più diretto.

Un metodo, .push(): 
    !ci permette di aggiungere elementi alla fine di un array. 

Ecco un esempio di utilizzo:

const itemTracker = ['item 0', 'item 1', 'item 2'];

itemTracker.push('item 3', 'item 4');

console.log(itemTracker); 
/ Output: ['item 0', 'item 1', 'item 2', 'item 3', 'item 4'];


Come funziona .push()?

- Accediamo al metodo push() usando la notazione a punto, 
    collegando push() all’array itemTracker.

- Lo chiamiamo come una funzione, perché .push() 
    è una funzione che JavaScript ci permette di usare direttamente su un array.

- .push() può ricevere un singolo argomento oppure più argomenti separati da virgole. 
    In questo esempio, aggiungiamo due elementi: 'item 3' e 'item 4' a itemTracker.

- Nota che .push() modifica (o mutua) itemTracker. 
    Per questo motivo, .push() è talvolta chiamato un metodo distruttivo dell’array:
        !perché cambia l’array originale.

Quando vogliamo un metodo che modifichi un array aggiungendo uno o più elementi, .push() è la scelta corretta!


*/

const chores = ['wash dishes', 'do laundry', 'take out trash'];

chores.push('item', 'anotherItem');
console.log(chores);



/* 
=============================
Il metodo .pop()
=============================
Un altro metodo degli array, .pop():
    !rimuove l’ultimo elemento di un array.

Esempio:

const newItemTracker = ['item 0', 'item 1', 'item 2'];

const removed = newItemTracker.pop();

console.log(newItemTracker); 
/  Output: [ 'item 0', 'item 1' ]
console.log(removed);
/  Output: item 2


Spiegazione:

Nell’esempio sopra, chiamando .pop() sull’array newItemTracker viene rimosso 'item 2' dalla fine dell’array.

!- .pop() non prende argomenti — si limita a rimuovere l’ultimo elemento dell’array.

!- .pop() restituisce il valore dell’ultimo elemento rimosso. 
    Nell’esempio, memorizziamo questo valore nella variabile removed per poterlo usare successivamente.

!- .pop() è un metodo che modifica l’array originale.

Quando è necessario modificare un array rimuovendo l’ultimo elemento, .pop() è il metodo corretto da usare.
*/

chores.pop();
console.log(chores);


/* 
============================
Altri metodi degli Array
============================
Esistono molti altri metodi degli array oltre a .push() e .pop(). 
Per approfondire, puoi consultare la documentazione ufficiale sugli array in JavaScript.

I metodi .pop() e .push() modificano l’array su cui vengono chiamati. 
Tuttavia, ci sono casi in cui non vogliamo alterare l’array originale, e in questi casi possiamo usare metodi non mutanti. 
È sempre consigliato leggere la documentazione per capire esattamente il comportamento di un metodo prima di usarlo.

Altri metodi degli array disponibili in JavaScript includono:

.join()

.slice()

.splice()

.shift()

.unshift()

.concat()

Usare questi metodi integrati rende più facile svolgere compiti comuni quando si lavora con gli array.



*/

groceryList.push('orange juice', 'bananas', 'coffee beans', 'brown rice', 'pasta', 'coconut oil', 'plantains') 
console.log(`Lista completa: ${groceryList}`);
groceryList.shift();
console.log(`Con il metodo .shift(): ${groceryList}`);
groceryList.unshift('popcorn')
console.log(`Con il metodo .unshift(): ${groceryList}`);


// console.log(`Primo array con il metodo .slice(): ${groceryList.slice(4,5)}`);
// console.log(`Secondo array con il metodo .slice(): ${groceryList.slice(5,5+1)}`);
// console.log(`Secondo array con il metodo .slice(): ${groceryList.slice(6,6+1)}`);
console.log(`Lista per l'amico: ${groceryList.slice(4, 7)}`);
console.log(groceryList);
const pastaIndex = groceryList.indexOf('pasta')
console.log(`Con il metodo .indexOf(): ${pastaIndex}`);


/* 
==========================
Array e funzioni
===========================

Nel corso di questa lezione abbiamo visto che gli array sono mutabili, 
ovvero modificabili. 
Ma cosa accade se proviamo a modificare un array all’interno di una funzione? 
L’array mantiene le modifiche dopo la chiamata della funzione oppure tali modifiche rimangono confinate all’interno della funzione?

Osserviamo il seguente esempio, in cui utilizziamo
.push()
su un array all’interno di una funzione. Ricordiamo che il metodo .push() muta, ossia modifica, un array:

const flowers = ['peony', 'daffodil', 'marigold'];

function addFlower(arr) {
    arr.push('lily');
}

addFlower(flowers);

console.log(flowers); // Output: ['peony', 'daffodil', 'marigold', 'lily']

Analizziamo ciò che è accaduto:

    - L’array flowers inizialmente contiene tre elementi.

    - La funzione addFlower() ha un parametro arr e utilizza .push() per aggiungere l’elemento 'lily' all’interno di arr.

    - Richiamiamo addFlower() passando come argomento flowers, il che esegue il codice all’interno di addFlower.

    - Controlliamo il valore di flowers e notiamo che ora include anche l’elemento 'lily': l’array è stato mutato!

!Pertanto, quando passiamo un array a una funzione, se l’array viene modificato all’interno della funzione, tale modifica sarà mantenuta anche al di fuori della funzione. 
?Questo concetto è anche noto come passaggio per riferimento (pass-by-reference), poiché ciò che viene passato alla funzione è un riferimento alla posizione in memoria in cui è memorizzata la variabile, 
?e la modifica avviene direttamente su quei dati.
*/

// Array di stringhe
const concept = ['arrays', 'can', 'be', 'mutated'];

// Funzione che prende come input un array
function changeArr(arr){
    // Cambia o aggiunge al terzo indice dell'array passato in input una stringa
    arr[3] = 'MUTATED';
}

// Invoco la funzione e gli passo come argomento l'array concept
changeArr(concept);
console.log(concept); // Output: [ 'arrays', 'can', 'be', 'MUTATED' ]

// Funzione per rimuovere gli elementi da un array
// Prende in input il parametro newArr
function removeElement(newArr){
    // Al parametro associo il metodo built-in .pop():
    // Rimuove l'ultimo elemento da un array e ritorna quell'elemento. 
    newArr.pop();
}; 

// Invoco la funzione e passo come argomento l'array concept
removeElement(concept);
// Controllo lo stato dell'array loggandolo in console
console.log(concept); //Output: [ 'arrays', 'can', 'be' ]


/* 
=================
Array annidati
===================

In precedenza abbiamo menzionato che gli array possono contenere altri array. 
Quando un array contiene un altro array, si parla di array annidato (nested array). 
Osserva il seguente esempio:

const nestedArr = [[1], [2, 3]];


Per accedere agli array annidati, possiamo utilizzare la notazione a parentesi quadre con l’indice, proprio come facciamo per qualsiasi altro elemento:

const nestedArr = [[1], [2, 3]];

console.log(nestedArr[1]); // Output: [2, 3]


Nota che nestedArr[1] recupera l’elemento all’indice 1, che è l’array [2, 3]. 
Possiamo poi accedere agli elementi interni dell’array annidato concatenando altre parentesi con gli indici:

const nestedArr = [[1], [2, 3]];

console.log(nestedArr[1]);    // Output: [2, 3]
console.log(nestedArr[1][0]); // Output: 2


Nel secondo console.log(), abbiamo due serie di parentesi quadre. 
Sappiamo che nestedArr[1] restituisce l’array [2, 3]. 
Per ottenere il primo elemento di quell’array, usiamo nestedArr[1][0] e otteniamo il valore 2.
*/

const numberClusters = [[1,2],[3,4],[5,6]]; 
const target = numberClusters[2][1];
console.log(target)