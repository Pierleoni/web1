/* 
==================================
Introduzione agli iteratori
==================================
Immagina di avere una lista della spesa e di voler sapere quali sono tutti gli articoli presenti: 
potresti scorrere ogni riga e leggere ciascun elemento. 
Questa operazione comune è analoga a ciò che dobbiamo fare quando vogliamo iterare, o scorrere, un array. 
Uno degli strumenti a nostra disposizione è il ciclo for. 
Tuttavia, abbiamo anche a disposizione metodi integrati degli array che forniscono funzionalità specifiche per l’iterazione.

I metodi integrati di JavaScript che ci aiutano a iterare sono chiamati metodi di iterazione, 
talvolta indicati come iteratori. 
!Gli iteratori sono metodi chiamati su array per manipolare elementi e restituire valori.

In questa lezione impareremo la sintassi di questi metodi di iterazione, i loro valori restituiti e come utilizzare la documentazione per comprenderli. 
Esploreremo inoltre come scegliere il metodo di iterazione più appropriato per un determinato compito.

*/

/* 
=============================
Il metodo .forEach()
=============================
Il primo metodo di iterazione che impareremo è .forEach().
Come suggerisce il nome, .forEach():
    !esegue lo stesso codice per ogni elemento di un array.
Es: 
grocieries.forEach(function(groceryItem){
    console.log(`-` + groceryItem)
})

Qui: 
    - L'identificatore è groceries (es: cont groceries = ['brown sugar', 'salt', 'cranberries', 'walnuts'])
    - L'iteratore è il .forEach()
    - la callback function è ciò che si trova dentro le parentesi dell'iteratore


L’esempio di codice precedente stampa in console una lista ben formattata della spesa. 
Vediamo la sintassi per invocare .forEach():

groceries.forEach():
    !chiama il metodo forEach sull’array groceries.

.forEach():
    !prende una funzione di callback come argomento. 
    !Ricorda che una funzione di callback è una funzione passata come argomento a un’altra funzione.

.forEach():
    !scorre l’array ed esegue la funzione di callback per ogni elemento. 
    ?Durante ogni esecuzione, l’elemento corrente viene passato come argomento alla funzione di callback.

    - Il valore restituito da .forEach() sarà sempre undefined.

Un altro modo per passare una callback a .forEach() è utilizzare la sintassi delle arrow function:

groceries.forEach(groceryItem => console.log(groceryItem));


Possiamo anche definire una funzione in anticipo da usare come callback:

function printGrocery(element){
    console.log(element);
}

groceries.forEach(printGrocery);


L’esempio precedente utilizza una dichiarazione di funzione, ma possiamo anche usare:

    - espressione di funzione, 
    - arrow function.

Tutti e tre i frammenti di codice fanno la stessa cosa. 
In ogni metodo di iterazione possiamo usare uno qualsiasi dei tre modi per fornire una funzione di callback come argomento all’iteratore.

È utile conoscere i diversi modi di passare funzioni di callback agli iteratori perché gli sviluppatori hanno stili diversi. 
Tuttavia, a causa della larga adozione di ES6, negli esercizi successivi utilizzeremo principalmente la sintassi arrow function.

*/

// Array di frutti
const fruits = ['mango', 'papaya', 'pineapple', 'apple'];

// Itero su ciascun elemento dell'array fruits
// E per ciascun elemento stampo una stringa formattata
fruits.forEach(fruit=>console.log(`I want to eat ${fruit}`));


/* 
=================================
Il metodo .map() 
=================================
Il secondo iteratore che vedremo è .map().
Quando .map() viene chiamato su un array:
    !prende come argomento una funzione di callback e restituisce un nuovo array!

Ecco un esempio di utilizzo di .map():

const numbers = [1, 2, 3, 4, 5]; 

const bigNumbers = numbers.map(number => {
    return number * 10;
});


.map() funziona in modo simile a .forEach(), 
!ma la differenza principale è che .map() restituisce un nuovo array.

Nell’esempio sopra:

    - numbers è un array di numeri.

    - bigNumbers conterrà il valore restituito dalla chiamata a .map() su numbers.

    !- numbers.map scorre ogni elemento dell’array numbers e passa l’elemento alla funzione di callback.

    - return number * 10 è il codice che vogliamo eseguire su ogni elemento dell’array. 
    Ogni valore dell’array numbers, moltiplicato per 10, viene salvato nel nuovo array.

Se osserviamo numbers e bigNumbers:

console.log(numbers);     // Output: [1, 2, 3, 4, 5]
console.log(bigNumbers);  // Output: [10, 20, 30, 40, 50]


*/

// Array di animali
const animals = ['Hen', 'elephant', 'llama', 'leopard', 'ostrich', 'Whale', 'octopus', 'rabbit', 'lion', 'dog'];

// Create the secretMessage array below
// itero sull'array di animali e per ciascun animale
// Ritorno un nuovo array con il primo carattere di ciascun animale
const secretMessage = animals.map(animal=>{return animal[0] })
console.log(secretMessage.join(''));



// Array di numeri grandi 
const bigNumbers = [100, 200, 300, 400, 500];

// Create the smallNumbers array below
// itero sull'array bigNumbers e per ciascun elemento 
// ritorno un nuovo array con il risultato della divisione di ciascun elemento diviso per 100
const smallNumbers = bigNumbers.map(nums=>{return nums/100});
console.log(smallNumbers)




/* 
======================================
Il metodo .filter()
======================================
Un altro metodo di iterazione molto utile è .filter().
!Come .map(), anche .filter() restituisce un nuovo array. 
Tuttavia: 
    !- .filter() restituisce un array contenente solo gli elementi che soddisfano una determinata condizione, 
    !filtrando quindi quelli indesiderati dall’array originale.

!La funzione di callback passata a .filter() deve restituire true o false a seconda dell’elemento ricevuto come argomento.

?Gli elementi per cui la callback restituisce true vengono inclusi nel nuovo array.

Ecco un esempio:
const words = ['chair', 'music', 'pillow', 'brick', 'pen', 'door']; 

const shortWords = words.filter(word => {
    return word.length < 6;
});

Spiegazione dell’esempio:

    - words è un array che contiene stringhe.

    - const shortWords = dichiara una nuova variabile che conterrà l’array restituito da .filter().

    - La callback è una arrow function che riceve un parametro word; 
        ogni elemento dell’array words verrà passato a questa funzione.

    - La condizione word.length < 6 è il criterio del filtro: 
        tutte le parole con meno di 6 caratteri saranno incluse nel nuovo array shortWords.


Verifichiamo i valori di words e shortWords:

console.log(words);       // Output: ['chair', 'music', 'pillow', 'brick', 'pen', 'door']; 
console.log(shortWords);  // Output: ['chair', 'music', 'brick', 'pen', 'door']

Notiamo che words non è stato modificato (non è stato “mutato”), mentre shortWords è un nuovo array.
*/

// Array di numeri random(sia int che float)
const randomNumbers = [375, 200, 3.14, 7, 13, 852];
// chiamo il metodo filter sull'array randomNumbers e salvo il risultato in una variabile che conterrà il nuovo array
// La callback function è un arraw function che riceve il parametro nums
const filteredNumbers = randomNumbers.filter(nums=>{
    // tutti i numeri minori di 250 verrano inclusi nel nuovo array
    // if (nums<250){
    //     return nums
    // }
    return nums<250;
});

console.log(filteredNumbers);

// Array di stringhe
const favoriteWords = ['nostalgia', 'hyperbole', 'fervent', 'esoteric', 'serene'];

const longFavoriteWords = favoriteWords.filter(words=>{
    return words.length>7;
});
console.log(longFavoriteWords);



/* 
=============================
Il metodo .findIndex()
==============================

A volte vogliamo trovare la posizione di un elemento in un array.
Per questo ci viene in aiuto il metodo .findIndex()!
Quando chiamiamo .findIndex() su un array:
!esso restituisce l’indice del primo elemento per cui la callback restituisce true.

const jumbledNums = [123, 25, 78, 5, 9]; 

const lessThanTen = jumbledNums.findIndex(num => {
    return num < 10;
});

Spiegazione:

    !- jumbledNums è un array che contiene numeri.

    !- const lessThanTen = dichiara una variabile che conterrà l’indice restituito da .findIndex().

    !- La callback è una arrow function con un singolo parametro num; ogni elemento dell’array viene passato alla funzione.

La condizione num < 10 è il criterio di ricerca: 
    !- .findIndex() restituirà l’indice del primo elemento per cui questa condizione risulta vera.


Vediamo il risultato:

console.log(lessThanTen); // Output: 3


Controlliamo quale elemento è in posizione 3:

console.log(jumbledNums[3]); // Output: 5


Perfetto: 
    l’elemento con indice 3 è il numero 5, che infatti è il primo elemento minore di 10.

!Se nessun elemento soddisfa la condizione, .findIndex() restituisce -1.

const greaterThan1000 = jumbledNums.findIndex(num => {
    return num > 1000;
});

console.log(greaterThan1000); // Output: -1


Questo indica che nessun elemento dell’array soddisfa la condizione.


*/
const arrayAnimals = ['hippo', 'tiger', 'lion', 'seal', 'cheetah', 'monkey', 'salamander', 'elephant'];

// Definisco variaibile in cui salvo il valore dell'indice dell'elemento 'elephant' in arrayAnimals
// La callback è una arrow function che riceve elem come parametro
const foundAnimal = arrayAnimals.findIndex(elem=>{
    // E restituisce l'indice dell'elemento 'elephant' contentuo in arrayAnimals
    return elem === 'elephant';
});

console.log(foundAnimal);
// Prova del 9
console.log(arrayAnimals[7]);


// Troviamo gli indici degli animali che iniziano con la lettera 's'

const startsWithS = arrayAnimals.findIndex(ele=>{
    return ele[0]=== 's';
});
console.log(startsWithS);


/* 
===================
Il metodo .reduce()
===================
Un altro metodo di iterazione ampiamente utilizzato è .reduce().
Il metodo .reduce():
    !restituisce un valore singolo dopo aver iterato su tutti gli elementi di un array, “riducendolo” quindi a un solo risultato. 
Osserviamo il seguente esempio:

const numbers = [1, 2, 4, 10];

const summedNums = numbers.reduce((accumulator, currentValue) => {
    return accumulator + currentValue
})

console.log(summedNums) // Output: 17


Ecco i valori di accumulator e currentValue man mano che iteriamo sull’array numbers:

Iterazione	accumulator	currentValue	return value
Prima	       1	          2	             3
Seconda	       3	          4	             7
Terza	       7	         10	            17


Ora esaminiamo l'uso di .reduce() nell'esempio precedente:

    ?- numbers è un array che contiene numeri.

    ?- summedNums è una variabile che memorizza il valore restituito da .reduce() invocato su numbers.

    ?- numbers.reduce() chiama il metodo .reduce() sull’array e accetta come argomento una funzione di callback.

    - La funzione di callback ha due parametri:
        !accumulator e currentValue.
        !L’accumulator parte dal primo elemento dell’array, mentre currentValue parte dal secondo. 
        (Vedi la tabella sopra per l’evoluzione dei valori.)

    !- Durante l’iterazione, il valore restituito dalla callback diventa il nuovo valore di accumulator per l’iterazione successiva, 
        !mentre currentValue assume ogni volta il valore dell’elemento corrente dell’array.

Il metodo .reduce() può anche accettare un secondo argomento opzionale per impostare manualmente il valore iniziale dell’accumulator. 
Ad esempio:

const numbers = [1, 2, 4, 10];

const summedNums = numbers.reduce((accumulator, currentValue) => {
    return accumulator + currentValue
}, 100)  // <- Secondo argomento di .reduce()

console.log(summedNums); // Output: 117

Ecco una tabella aggiornata che considera il secondo argomento (100):

Iterazione	accumulator	currentValue	return value
Prima	        100	           1	        101
Seconda	        101	           2	        103
Terza	        103	           4	        107
Quarta	        107	           10	        117
*/

const newNumbers = [1, 3, 5, 7];

const newSum = newNumbers.reduce((accumulator, currentValue)=>{
    console.log('Il valore dell\'accumulatore: ', accumulator);
    console.log('Il valore corrente: ', currentValue);
    return accumulator+currentValue;
},10);
console.log(newSum);




/* 
================================
Documentazione sugli iteratori
================================

Esistono molti altri metodi integrati degli array, la cui lista completa è disponibile nella pagina “Array iteration methods” di MDN.

La documentazione per ciascun metodo contiene diverse sezioni:

    - una breve definizione

    - un blocco con la sintassi corretta per utilizzare il metodo

    - un elenco dei parametri che il metodo accetta o richiede

    - il valore restituito dalla funzione

    - una descrizione estesa

    - esempi dell’uso del metodo

    - altre informazioni aggiuntive

Durante gli esercizi che seguono, tieni presente che il codice contiene alcuni errori. 
Utilizza la documentazione del metodo per individuare l’errore oppure per completare le parti mancanti, così da far funzionare correttamente il codice.
*/

const words = ['unique', 'uncanny', 'pique', 'oxymoron', 'guise'];

// Something is missing in the method call below
// Il metodo .some(): 
    // - ritorna ture se trova un solo elemento in un array che soddisfa la funzione di testing fornita
    // Altrimenti ritorna false
// Itero sull array words
// La callback function è un arrow function che
// controlla se esistono elementi la cui lunghezza è minore di 6 caratteri 
console.log(words.some((word) => {
  return word.length < 6; //Output: true
}));

// Use filter to create a new array
const interestingWords = words.filter(elem=>{
    return elem.length>5;
});
console.log(interestingWords);


// Make sure to uncomment the code below and fix the incorrect code before running it

// Il metodo every() è il contrario di some(): 
    // ritorna false se trova un solo elemento in un array che non soddisfa la fuzione di testing fornita
    // Altrimenti ritorna true.



console.log(interestingWords.every((word) => {return word.length>5; } ));





// Scegli i giusti iteratori
const cities = ['Orlando', 'Dubai', 'Edinburgh', 'Chennai', 'Accra', 'Denver', 'Eskisehir', 'Medellin', 'Yokohama'];

const nums = [1, 50, 75, 200, 350, 525, 1000];

//  Choose a method that will return undefined
cities.map(city => console.log('Have you visited ' + city + '?'));

// Choose a method that will return a new array
const longCities = cities.filter(city => city.length > 7);

// Choose a method that will return a single value
const word = cities.reduce((acc, currVal) => {
  return acc + currVal[0]
}, "C");

console.log(word)

// Choose a method that will return a new array
const smallerNums = nums.map(num => num - 5);

// Choose a method that will return a boolean value
nums.some(num => num < 0);

