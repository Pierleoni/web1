/* 
==============
If statements
==============
Spesso svolgiamo un’azione basandoci su una condizione. 
Ad esempio, se oggi il tempo è bello, allora usciamo. Se suona la sveglia, allora la spegniamo. Se siamo stanchi, allora andiamo a dormire.

In programmazione, possiamo eseguire un’operazione basandoci su una condizione utilizzando un’istruzione if:

```
if (true) {
    console.log('This message will print!'); 
}// Prints: This message will print!
```
Osserva l’esempio precedente: abbiamo un’istruzione if.
L’istruzione if è composta da:

1. La parola chiave `if` seguita da una coppia di parentesi tonde `()` 
    e poi da un blocco di codice, wrappato da una coppia di parentesi graffe `{}`.

2. All’interno delle parentesi tonde ():
    viene inserita una condizione che viene valutata come true o false.

Se la condizione è valutata come true:
    il codice dentro le parentesi graffe {} viene eseguito.

Se la condizione è valutata come false:
    il blocco non verrà eseguito.

*/

// Dichiariamo una variabile `sale` e assegnamogli il valore `true` 
let sale = true; 
// Creiamo una if stamentent: 
    // Forniamo una condizione all'if statement di sale
    // Dentro il corpo del if usiamo lo statement `console.log()` per stampare la stringa `Time to buy`

// Ora cambiamo il valore di sale in sale = false 
sale = false; 
if (sale){
    console.log('Time to buy!')
}

// Mentre se il valore della variabile è false
// let buy = false; 

// per fare in modo che il codice nel blocco if venga eseguito basta usare l'operatore NOT 
// if(!buy){
//     console.log("Das Kapital!")
// };

/* 
==========================
If...Else statements
=========================
Nell’esercizio precedente, abbiamo utilizzato un’istruzione if che verificava una condizione per decidere se eseguire o meno un blocco di codice. 
In molti casi, potremmo avere del codice che vogliamo eseguire se la condizione risulta falsa.

Se vogliamo aggiungere un comportamento predefinito all’istruzione if, 
possiamo aggiungere un’istruzione else per eseguire un blocco di codice quando la condizione risulta falsa. 
Dai un’occhiata all’esempio con l’inclusione di un’istruzione else:
if (false) {
  console.log('The code in this block will not run.');
} else {
  console.log('But the code in this block will!');
}// Prints: But the code in this block will!


Un’istruzione `else` deve essere abbinata a un’istruzione `if`, insieme, vengono chiamate istruzioni `if...else` o blocco `if...else`.

Nell’esempio sopra, l’istruzione `else`:

- Utilizza la parola chiave `else` subito dopo il blocco di codice di un’istruzione `if`.

- Ha un blocco di codice racchiuso tra parentesi graffe {}.

Il codice all’interno dell’istruzione else viene eseguito quando la condizione dell’if risulta falsa.

Le istruzioni if...else ci permettono di automatizzare soluzioni a domande del tipo sì/no, note anche come decisioni binarie.
*/

// Riprendiamo l'esercizio fatto sopra:


if(sale) {
    console.log('Time to buy!');
}else{
    console.log('Time to wait for a sale.')
}


/* 
==========================
Operatori di comparazione
==========================
Quando scriviamo istruzioni condizionali, 
a volte dobbiamo utilizzare diversi tipi di operatori per confrontare valori. 
Questi operatori sono chiamati operatori di confronto.

Ecco un elenco di alcuni operatori di confronto utili e la loro sintassi:

minore di: `<`

maggiore di: `>`

minore o uguale a: `<=`

maggiore o uguale a: `>=`

è uguale a: `===`

non è uguale a: `!==`

!Gli operatori di confronto confrontano il valore a sinistra con il valore a destra. 
Ad esempio:
10 < 12 // Evaluates to true

Può essere utile pensare alle istruzioni di confronto come a delle domande:
    Quando la risposta è “sì”, l’istruzione viene valutata come true, 
    mentre quando la risposta è “no”, l’istruzione viene valutata come false. 
Il codice sopra, ad esempio, pone la domanda: 10 è minore di 12? Sì! 
Quindi 10 < 12 viene valutato come true.

Possiamo anche utilizzare gli operatori di confronto su diversi tipi di dato, come le stringhe:
'apples' === 'oranges' // false


Nell’esempio sopra, stiamo utilizzando l’operatore di identità (`===`) per verificare se la stringa 'apples' è uguale alla stringa 'oranges'. 
Poiché le due stringhe non sono uguali, l’istruzione di confronto viene valutata come false.

Tutte le istruzioni di confronto vengono valutate come true o false e sono composte da:

?1. Due valori che verranno confrontati

?2. Un operatore che separa i valori e li confronta di conseguenza (`>`, `<`, `<=`, `>=`, `===`, `!==`)

*/

// Dichiaro variabile hungerLevel = 7

let hungerLevel = 7; 
// In un blocco if...else, confrontiamo se hungerLevel è maggiore di 7
// Se è true stampiamo Time to eat!
// Se è false stampiamo We can eat later!
if (hungerLevel>7){
    console.log('Time to eat!')
}else{
    console.log('We can eat later!')
};


/* 
=======================
Operatori Logici
======================
Lavorare con le istruzioni condizionali significa che utilizzeremo valori booleani, cioè true o false. 
In JavaScript esistono operatori che lavorano con valori booleani, noti come operatori logici. 
Possiamo utilizzare gli operatori logici per aggiungere una logica più sofisticata alle nostre condizioni. 
Ci sono tre operatori logici principali:

1. l’operatore and (`&&`)

2. l’operatore or (`||`)

3. l’operatore not, noto anche come bang operator (`!`)

Quando utilizziamo l’operatore `&&`, stiamo verificando che due condizioni siano entrambe vere:
if (stopLight === 'green' && pedestrians === 0) {
    console.log('Go!');
} else {
    console.log('Stop');
};

Quando utilizziamo l’operatore `&&`: 
!entrambe le condizioni devono risultare true affinché l’intera condizione venga valutata come true ed eseguita. 
!In caso contrario, se anche solo una delle due condizioni è false, la condizione && sarà valutata come false ed eseguirà il blocco else.

Se ci interessa che almeno una delle due condizioni sia vera, possiamo utilizzare l’operatore ||:
if (day === 'Saturday' || day === 'Sunday') {
    console.log('Enjoy the weekend!');
} else {
    console.log('Do some work.');
};

Quando utilizziamo l’operatore `||`:
!basta che una sola delle condizioni sia vera affinché l’intera istruzione venga valutata come true.
Nell’esempio di codice sopra:
se `day === 'Saturday'` oppure `day === 'Sunday'` risulta vera, 
    la condizione if sarà valutata come true ed eseguirà il suo blocco di codice.
Se la prima condizione in un’istruzione `||` risulta vera, 
la seconda condizione non verrà nemmeno controllata. 
Solo se day === 'Saturday' risulta falsa, verrà valutata day === 'Sunday'.
Il codice nel blocco else verrà eseguito solo se entrambe le condizioni risultano false.

L’operatore not (!) inverte, o nega, il valore di un booleano:
let excited = true;
console.log(!excited); // Prints false

let sleepy = false;
console.log(!sleepy); // Prints true

In pratica, l’operatore `!` prende un valore true e lo trasforma in false, oppure prende un valore false e lo trasforma in true.

Gli operatori logici sono spesso utilizzati nelle istruzioni condizionali per aggiungere un ulteriore livello di logica al nostro codice.
*/

// Daye queste due variabili
let mood = 'sleepy';
let tirednessLevel = 6;
// Usiamo blocco if..else dove: 
    // Se mood === sleepy e tirednessLevel maggiore di 8 stampiamo 'time to sleep'
    // Altrimenti stampiamo 'not bedtime yet'
if (mood === 'sleepy' && tirednessLevel >8){
    console.log('time to sleep')
}else{
    console.log('not bedtime yet')
};

if (mood === 'sleepy'||!tirednessLevel>8){
    console.log('time to sleep')
}else{
    console.log('not bedtime yet')
};


/* 
==============
Truthy e Falsy
==============
Consideriamo come i tipi di dato non booleani, come stringhe o numeri, 
vengano valutati quando vengono controllati all’interno di una condizione.

A volte può essere utile verificare se una variabile esiste, 
senza necessariamente controllare se ha un valore specifico: 
    si vuole solo accertarsi che la variabile abbia un valore assegnato.

Ecco un esempio:
```
let myVariable = 'I Exist!';

if (myVariable) {
    console.log(myVariable)
} else {
    console.log('The variable does not exist.')
}
```
Il blocco di codice nell’istruzione if verrà eseguito perché myVariable 
ha un valore truthy; 
anche se il valore di myVariable non è esplicitamente true, quando viene utilizzato in un contesto booleano o condizionale, viene valutato come true perché gli è stato assegnato un valore non falsy.

Allora, quali valori sono considerati falsy, cioè vengono valutati come false quando usati in una condizione? L’elenco dei valori falsy include:

1. 0

2. stringhe vuote come "" o ''

3. null, che rappresenta l’assenza totale di valore

4. undefined, che rappresenta una variabile dichiarata ma senza valore assegnato

5. NaN, cioè Not a Number

Esempio: 
let numberOfApples = 0;

if (numberOfApples){
   console.log('Let us eat apples!');
} else {
   console.log('No apples left!');
}// Prints 'No apples left!'

La condizione viene valutata come false perché il valore di numberOfApples è 0.
Poiché 0 è un valore falsy, il blocco di codice all’interno dell’istruzione else verrà eseguito.
*/
// Dato questo codice; wordCount è falsy (wordCount = 0) cambio il suo valore affinchè sia truthy
let wordCount = 0.1;

if (wordCount) {
    console.log("Great! You've started your work!");
} else {
    console.log('Better get to work!');
}

// favoritePhrase è truthy, cambio il suo valore, mantendo il tipo stringa, affinche diventi falsy
let favoritePhrase = '';

if (favoritePhrase) {
    console.log("This string doesn't seem to be empty.");
} else {
    console.log('This string is definitely empty.');
}

/* 
============================
Truthy and Falsy Assignment
============================
Le valutazioni truthy e falsy aprono un mondo di possibilità per scrivere codice più conciso!

Supponiamo di avere un sito web e di voler utilizzare il nome utente di un utente per creare un saluto personalizzato. 
A volte, l’utente non ha un account, rendendo la variabile username falsy. 
Il codice qui sotto verifica se username è definito e assegna una stringa di default se non lo è:

let username = '';
let defaultName;

if (username) {
    defaultName = username;
} else {
    defaultName = 'Stranger';
}

console.log(defaultName); // Prints: Stranger


Se combini la tua conoscenza degli operatori logici, 
puoi utilizzare una forma abbreviata per il codice sopra. 
In una condizione booleana, JavaScript assegna il valore truthy a una variabile se utilizzi l’operatore `||` nell’assegnazione:

let username = ''; //è falsy
let defaultName = username || 'Stranger'; // siccome username è falsy l'operatore OR assegna alla variabile la stringa 'Stranger'

console.log(defaultName); // Prints: Stranger

Poiché le istruzioni `||` controllano prima la condizione a sinistra, la variabile defaultName verrà assegnata al valore effettivo di username se questo è truthy, 
o verrà assegnata al valore 'Stranger' se username è falsy.
Questo concetto è noto anche come valutazione short-circuit (short-circuit evaluation).


*/

// Dato questo codice usiamo la short-circuit evaluation sulla seconda variabile 
let tool = '';
let writingUtensil = tool || 'pen'; // L'OR guarda prima a sinistra, valuta tool che è falsy→ passa a destra e valuta la stringa 'pen' che è truthy e difatti la assegna come valore di default. 
console.log(`The ${writingUtensil} is mightier than the sword.`); //Expected Ouptut: "The pen is mightier than the sword"

// Ora cambiamo il valore di tool in 'marker'
tool = 'marker'
writingUtensil = tool || 'pen';
console.log(`The ${writingUtensil} is mightier than the sword.`) //Expected Output: `The marker is mightier than the sword.`


/* 
=====================
Operatore Ternario
====================
Rimanendo nello spirito dell'usare la sintassi short-hand, possiamo usare l'operatore ternario per semplificare il blocco if...else
Esempio: 

let isNightTime = true;

if (isNightTime) {
    console.log('Turn on the lights!');
} else {
    console.log('Turn off the lights!');
}


In questo caso possiamo usare l'operatore ternario per eseguire la stessa funzionalità: 

isNightTime ? console.log('Turn on the lights!') : console.log('Turn off the lights!');

Nell’esempio sopra:

La condizione, isNightTime, è posta prima del ?.

Due espressioni seguono il ? e sono separate dai due punti :.

Se la condizione risulta true, viene eseguita la prima espressione.

Se la condizione risulta false, viene eseguita la seconda espressione.

Proprio come le istruzioni if...else, 
gli operatori ternari possono essere utilizzati per condizioni che vengono valutate come true o false.

NOTA: QUando usare un blocco `if...else` e quando un operatore ternario?
Gli operatori ternari si usano al posto dei blocchi condizionali per: 
    - assegnare un valore a una variabile o ritornare un risultato in modo rapido.
    - Migliore per condizioni semplici e brevi.
Mentre le istruzioni condizionali sono utili per: 
    - Sintassi più estesa, più leggibile per blocchi di codice complessi.
    - Utile quando devi eseguire più istruzioni in ciascun ramo della condizione.
    Es: 
        if (isNightTime) {
            console.log('Good night');
            turnOnNightLight();
        } else {
            console.log('Good day');
            openCurtains();
        }
    Qui il ternario sarebbe difficile da leggere e poco pratico.
Quindi la regola pratica è: 
Ternario → per assegnazioni o operazioni brevi.

If...else → per logica complessa o più istruzioni.
*/

// Dato questo codice refattoriziamolo usando l'operatore ternario

let isLocked = false;
isLocked ? console.log('You will need a key to open the door.') : console.log('You will not need a key to open the door.');
// if (isLocked) {
//     console.log('You will need a key to open the door.');
// } else {
//     console.log('You will not need a key to open the door.');
// };

let isCorrect = true;

isCorrect?console.log('Correct!'): console.log('Incorrect!');

// if (isCorrect) {
//     console.log('Correct!');
// } else {
//     console.log('Incorrect!');
// }

let favoritedPhrase = 'Love That!';

// Metodo preciso: controlla che la variabile abbia quel valore specifico
favoritePhrase === 'Love That!' ? console.log('I love that!') : console.log("I don't love that!");

// Metodo generico: controlla che la variabile abbia un valore truthy
favoritedPhrase?  console.log('I love that!'): console.log("I don't love that!");


// if (favoritedPhrase === 'Love That!') {
//     console.log('I love that!');
// } else {
//     console.log("I don't love that!");
// }

/* 
======================
L'istruzione else if
======================
Ritornando all'istruzione if e if...else, 
possiamo aggiungere più condizioni al nostro if...else usando un’istruzione else if.
L’istruzione else if permette di avere più di due possibili risultati. 
Puoi aggiungere quante istruzioni else if vuoi per creare condizioni più complesse!

L’istruzione else if viene sempre dopo l’if e prima dell’else.
Anche l’istruzione else if prende una condizione. Ecco la sintassi:
let stopLight = 'yellow';

if (stopLight === 'red') {
    console.log('Stop!');
} else if (stopLight === 'yellow') {
    console.log('Slow down.');
} else if (stopLight === 'green') {
    console.log('Go!');
} else {
    console.log('Caution, unknown!');
}

Le istruzioni else if ti permettono di avere molteplici possibili risultati.
Le istruzioni if/else if/else vengono lette dall’alto verso il basso, 
quindi il primo blocco la cui condizione risulta true è quello che viene eseguito, gli altri blocchi sotto anche se sono true vengono ignorati.

Nell’esempio sopra, poiché stopLight === 'red' risulta false 
e stopLight === 'yellow' risulta true, 
viene eseguito il codice all’interno del primo else if.
Le restanti condizioni non vengono valutate.
Se nessuna condizione risultasse true, allora verrebbe eseguito il codice all’interno dell’else.

*/

// Gestiamo il cambio di stagioni, aggiungimao un else if uguale a winter
// e stampiamo 'It\'s winter! Everything is covered in snow.'
let season = 'summer';

if (season === 'spring') {
    console.log('It\'s spring! The trees are budding!');
} else if (season === "winter") {
    console.log('It\'s winter! Everything is covered in snow.');
// Aggiungiamo un altro else if e controlliamo che season è uguale a fall;
// se si stampiamo 'It\'s fall! Leaves are falling!'
}else if (season === "fall") {
    console.log('It\'s fall! Leaves are falling!');
// Aggiungiamo un altra istruzione else if per controllare se season è uguale a summer
// se si stampiamo 'It\'s sunny and warm because it\'s summer!'
}else if (season === "summer") {
    console.log('It\'s sunny and warm because it\'s summer!');
}else {
    console.log('Invalid season.');
}


/* 
====================
La keyword switch
====================
Le istruzioni else if sono uno strumento molto utile quando dobbiamo controllare più condizioni.
In programmazione, 
capita spesso di dover verificare diversi valori e gestire ciascuno in modo differente. 
Ad esempio:
let groceryItem = 'papaya';

if (groceryItem === 'tomato') {
    console.log('Tomatoes are $0.49');
} else if (groceryItem === 'papaya'){
    console.log('Papayas are $1.29');
} else {
    console.log('Invalid item');
}


Nel codice sopra, abbiamo una serie di condizioni che verificano se un valore corrisponde alla variabile groceryItem. 
Il nostro codice funziona, ma immagina se dovessimo controllare 100 valori diversi! 
Scrivere così tante istruzioni else if sarebbe un vero fastidio.

Un’istruzione switch offre una sintassi alternativa più facile da leggere e scrivere. 
Una dichiarazione switch appare così:
let groceryItem = 'papaya';

switch (groceryItem) {
    case 'tomato':
        console.log('Tomatoes are $0.49');
        break;
    case 'lime':
        console.log('Limes are $1.49');
        break;
    case 'papaya':
        console.log('Papayas are $1.29');
        break;
    default:
        console.log('Invalid item');
        break;
}// Prints 'Papayas are $1.29'

- La parola chiave switch avvia l’istruzione ed è seguita da ( ... ): 
    contiene il valore che ciascun case confronterà. 
    Nell’esempio, il valore o l’espressione della dichiarazione switch è groceryItem.

- All’interno del blocco { ... } ci sono più case:
    La parola chiave case verifica se l’espressione corrisponde al valore specificato che segue. 
    Il valore del primo case è 'tomato'. 
    Se il valore di groceryItem fosse 'tomato', verrebbe eseguito il console.log() di quel case.

- Il valore di groceryItem è 'papaya':
    quindi viene eseguito il terzo case — 'Papayas are $1.29' 
    viene stampato in console.

- La parola chiave break: 
    !significa esci dal blocco  non eseguire altri codici o controllare altri case all’interno dello stesso blocco. 
    Nota: 
        ?senza i break, il primo case che corrisponde verrebbe eseguito, ma verrebbero eseguiti anche tutti i case successivi, indipendentemente dal fatto che corrispondano o meno, incluso il default. 
    Questo comportamento è diverso dalle istruzioni condizionali if/else, che eseguono solo un blocco di codice.

Alla fine di ogni dichiarazione switch c’è un default: 
    !Se nessuno dei case risulta vero, allora viene eseguito il codice all’interno del default.

*/

// Scriviamo uno switch statement per decidere quale medaglia ha vinto un atleta
let athleteFinalPosition = 'first place';
switch (athleteFinalPosition){
    case 'second place':
        console.log('silver medal');
        break;
    case 'third place':
        console.log('bronze medal');
        break;
    case 'first place':
        console.log('gold medal');
        break;
    default:
        console.log('Not qualified');
        break;
}

