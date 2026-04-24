/* 
======================================================
Dichiarazioni delle funzioni (function declaration)
======================================================

In JavaScript esistono diversi modi per creare una funzione. 
Uno di questi consiste nell’utilizzare una function declaration. 
Così come una dichiarazione di variabile associa un valore a un nome di variabile, 
una dichiarazione di funzione associa una funzione a un nome, o identificatore. 
Osserva la struttura di una function declaration riportata di seguito:




Una dichiarazione di funzione è composta da:

1. La keyword `function`

2. Il nome della funzione, o identificatore, seguito dalle parentesi tonde `()`

3. Un corpo della funzione: ovvero il blocco di statements necessari per eseguire un compito specifico, racchiuso tra parentesi graffe `{...}`

Una function declaration è quindi una funzione associata a un identificatore, o nome. 
Nel prossimo esercizio verrà mostrato come eseguire il codice contenuto nel corpo della funzione.

È inoltre importante conoscere la funzionalità chiamata hoisting in JavaScript:
    !consente di accedere alle dichiarazioni di funzione anche prima che esse vengano definite nel codice.

Osserva un esempio di hoisting:
greetWorld(); // Output: Hello, World!

function greetWorld() {
    console.log('Hello, World!');
}


Osserva come l’hoisting abbia permesso di chiamare `greetWorld()` prima che la funzione greetWorld() fosse definita. Poiché l’utilizzo dell’hoisting non è considerato una buona pratica, 
è sufficiente essere consapevoli di questa caratteristica.
*/


// Usiamo la function declaration per dichiarare una funzione 
function getReminder(){
    console.log('Water the plants.')
};

// Creiamo un altra funzione che stampa un messaggio di saluto in spagnolo
function greetInSpanish(){
    console.log('Buenas tardes.')
};


/* 
==================================
Chiamare (invocare) una funzione
==================================
Come abbiamo visto negli esercizi precedenti, 
una function declaration associa una funzione a un identificatore.

Tuttavia, 
una dichiarazione di funzione non esegue il codice presente nel corpo della funzione: 
    si limita a dichiararne l’esistenza. 
    Il codice all’interno del corpo della funzione viene eseguito solo quando la funzione viene chiamata.

Per chiamare una funzione:
    scrivere il nome della funzione seguito dalle parentesi tonde.

ad esempio della prima funzione dichiarata: 
greetWorld() 

Questa chiamata della funzione `greetWorld()` esegue il corpo della funzione, o tutti gli statements tra le parentesi graffe nella dichiarazione della funzione.

Ovviamente possiamo chiamare la funzione quante volte ne volgiamo.
*/

// Dichiarao una funzione che stampa un messaggio di ringraziamento 
function sayThanks(){
    console.log('Thank you for your purchase! We appreciate your business.');
}

// Invoco la funzione `sayThanks` per far eseguire il suo contenuto 
sayThanks()


/* 
====================================
Parametri e argomenti delle funzioni
====================================
Finora, le funzioni che abbiamo creato eseguono un’attività senza alcun input. 
Tuttavia, alcune funzioni possono ricevere degli input e utilizzarli per svolgere un certo compito. 
Quando dichiariamo una funzione, possiamo specificare dei **parametri**.

I parametri:
    - consentono alle funzioni di accettare uno o più valori in ingresso ed eseguire un’attività utilizzando tali valori. 
    Essi funzionano come *"segnaposto"* per le informazioni che verranno fornite alla funzione nel momento in cui verrà chiamata.

Osserviamo come specificare dei parametri all’interno della dichiarazione di una funzione:
function calculateArea(width, height){
    console.log(width*height)
}


Nel diagramma sopra, `calculateArea()`: 
    - calcola l’area di un rettangolo sulla base di due valori in ingresso, *width* e *height*. 
    - I parametri sono indicati tra parentesi come width e height e, all’interno del corpo della funzione, si comportano come normali variabili. 
    - I parametri width e height fungono da segnaposto per i valori che verranno moltiplicati tra loro.

Quando si chiama una funzione che prevede dei parametri, 
specifichiamo i valori tra le parentesi che seguono il nome della funzione. 
I valori passati alla funzione al momento della chiamata sono detti argomenti:
    - Gli argomenti possono essere passati alla funzione sia come valori diretti sia come variabili.

calculateArea (10,6) // identificatore: calculateArea
/ arogmenti come valori: 10,6

Nella chiamata della funzione mostrata sopra, 
il numero 10 viene passato come width e 6 viene passato come height. 
Osserva che l’ordine con cui gli argomenti vengono passati e assegnati segue l’ordine in cui i parametri sono dichiarati.

const rectWidth = 10; 
const rectHeight = 6; 

calculateArea(rectWidth, rectHeight); //identificatore: calculateArea
/ argomenti come variabili: const rectWidth, const rectHeight

Le variabili `rectWidth` e `rectHeight` vengono inizializzate con i valori dell’altezza e della larghezza di un rettangolo prima di essere utilizzate nella chiamata della funzione.

Usando i parametri, 
calculateArea() può essere riutilizzata per calcolare l’area di qualsiasi rettangolo! 


*/

// Riprendiamo la funzione sayThanks,
// Aggiungiamo un parametro `name` e concateniamolo nel messaggio di log
function sayThank(name) {
    console.log('Thank you for your purchase, ' + name + '! We appreciate your business.');
}
// Invoco la funzione e gli passo come parametro la stringa 'Bob'
sayThank("Bob") //Output : Thank you for your purchase,Bob! We appreciate your business.


/* 
=======================
Parametri di defualt 
=======================
Una delle funzionalità introdotte in ES6 è la possibilità di utilizzare parametri di default. 
I parametri di default permettono ai parametri di avere un valore predefinito nel caso in cui non venga passato alcun argomento alla funzione, 
oppure se l’argomento risulta undefined quando la funzione viene chiamata.

Osserva il seguente frammento di codice che utilizza un parametro di default:
function greeting (name = 'stranger') {
    console.log(`Hello, ${name}!`)
}

greeting('Nick') // Output: Hello, Nick!
greeting() // Output: Hello, stranger!



Nell’esempio sopra: 
    - è stato utilizzato l’operatore `=` per assegnare al parametro un valore predefinito pari a 'stranger'. 
    - Questo risulta utile nel caso in cui si desideri includere un saluto predefinito non personalizzato.


Quando il codice esegue `greeting('Nick')`:
    - il valore dell’argomento viene passato alla funzione e 'Nick' sostituisce il valore predefinito 'stranger', 
    - registrando quindi nel console log: "Hello, Nick!".

Quando non viene fornito alcun argomento nella chiamata `greeting()`:
    - viene utilizzato il valore predefinito 'stranger'
    - nel console log appare: "Hello, stranger!".

Utilizzando un parametro di default, è possibile gestire in modo corretto i casi in cui un argomento non venga passato a una funzione che ne prevede uno.
*/

// Data questa funzione ridefinaimo i parametri con valori di default
function makeShoppingList(item1= "Milk", item2= "Bread", item3= "Eggs"){
    console.log(`Remember to buy ${item1}`);
    console.log(`Remember to buy ${item2}`);
    console.log(`Remember to buy ${item3}`);
}
makeShoppingList()
makeShoppingList("carrots", "potatoes", "meat", "eggs")

/* 
NOTA: a differenza di python dove passare più argomenti di quanti ne accetti una funzione genera un errore,
in JS l'/gli argomento/i extra vengono semplicemente ignorati dalla funzione.
Quindi in JavaScript: 
    !- passare più argomenti di quanti ne accetti una funzione non genera un errore


*/


/* 
=======================
Return statement
=======================
Quando una funzione viene chiamata, 
il computer esegue il codice della funzione e ne valuta il risultato. 
Per impostazione predefinita, il valore risultante è `undefined`.

function rectangleArea(width, height) {
    let area = width * height;
}
console.log(rectangleArea(5, 7)) // Prints undefined


Nell’esempio di codice, 
abbiamo definito una funzione per calcolare l’area a partire dai parametri width e height. 
Poi rectangleArea() viene chiamata con gli argomenti 5 e 7. 
Tuttavia, quando abbiamo provato a stampare il risultato, abbiamo ottenuto undefined. 
Abbiamo scritto male la funzione? 
No! In realtà, la funzione ha funzionato correttamente e il computer ha calcolato l’area pari a 35, ma non l’abbiamo catturata. 
Come possiamo fare allora? Con la parola chiave return!
Quindi la funzione può essere riscritta cosi
function rectangleArea(width, height) {
    let area = width * height;
    return area
}
console.log(rectangleArea(5, 7)) // Prints undefined


Per restituire informazioni dalla chiamata di una funzione, 
utilizziamo un return statement. 
Per creare un return statement, usiamo la parola chiave return seguita dal valore che vogliamo restituire. 
Come abbiamo visto prima, se il valore non viene specificato, viene restituito undefined.

Quando un return statement viene usato all’interno del corpo di una funzione, l’esecuzione della funzione si interrompe e il codice che segue non viene eseguito. 
Guarda l’esempio seguente:
function rectangleArea(width, height) {
    if (width < 0 || height < 0) {
        return 'You need positive integers to calculate area!';
    }
    return width * height;
}


Se un argomento per width o height è minore di 0, 
allora rectangleArea() restituirà 'You need positive integers to calculate area!'. 
Il secondo return — width * height — non verrà eseguito.

La parola chiave return è potente perché permette alle funzioni di produrre un output. 
Possiamo poi salvare questo output in una variabile per utilizzarlo in seguito.
*/

// Dichiaro funzione 
function monitorCount(rows, columns){
    result = rows*columns
    return result
}

const numOfMonitors = monitorCount(5,4);
console.log(numOfMonitors); 


/* 
=====================
Funzione Helper
=====================
Possiamo anche usare il valore restituito da una funzione all’interno di un’altra funzione. 
Queste funzioni chiamate all’interno di un’altra funzione sono spesso indicate come helper functions. 
Poiché ogni funzione svolge un compito specifico, il nostro codice risulta più facile da leggere e da debuggare se necessario.

Se volessimo definire una funzione che converte la temperatura da Celsius a Fahrenheit, 
potremmo scrivere due funzioni come segue:
function multiplyByNineFifths(number) {
    return number * (9/5);
};

function getFahrenheit(celsius) {
    return multiplyByNineFifths(celsius) + 32;
};

getFahrenheit(15); // Returns 59

Nell’esempio sopra:

    - getFahrenheit() viene chiamata con 15 passato come argomento.

    - Il blocco di codice all’interno di getFahrenheit() chiama multiplyByNineFifths() e passa 15 come argomento.

    - multiplyByNineFifths() prende 15 come valore per il parametro number.

    - Il blocco di codice all’interno della funzione multiplyByNineFifths() moltiplica 15 per (9/5), ottenendo 27.

    - 27 viene restituito alla chiamata della funzione in getFahrenheit().

    - getFahrenheit() continua l’esecuzione. Somma 32 a 27, ottenendo 59.

    - Infine, 59 viene restituito alla chiamata getFahrenheit(15).

Possiamo usare le funzioni per separare piccole parti di logica o compiti e poi riutilizzarle quando necessario. Scrivere helper functions aiuta a suddividere compiti grandi e complessi in attività più piccole e gestibili.
*/

// Scriviamo un altra funzione che usa la funzione scritta prima (`monitorCount`)
function costOfMonitors(rows, columns){
    // Aggiungo il return che restiruisce la chiamata di monitorCount() moltiplicato per 200
    return monitorCount(rows, columns)*200;
}

// Salvo la chiamata della funzione in una variabile 
const totalCost = costOfMonitors(5,4);
// Stampo il valore della variabile 
console.log(totalCost)

/* 
==============================
Function Expressions
=============================
Un altro modo per definire una funzione è utilizzare un’espressione di funzione (function expression). 
Per definire una funzione all’interno di un’espressione: possiamo usare la parola chiave function. 
In una function expression, il nome della funzione di solito viene omesso. 
Una funzione senza nome è chiamata funzione anonima (anonymous function). 
Una function expression viene spesso memorizzata in una variabile per poterla richiamare in seguito.

Considera la seguente function expression:
const calculateArea = function (width,height){
    const area = width*height;
    return area;
}

In questo caso l'identificatore è il nome della variabile `calculateArea`
il ruolo della keyword function rimane invariato come i ruoli dei parametri della funzione

Per dichiarare una function expression:

    !- Dichiara una variabile in modo che il nome della variabile diventi il nome, o identificatore, della funzione. 
    ?NOTA: Dalla versione ES6 in poi, è pratica comune usare const come parola chiave per dichiarare la variabile.

    - Assegnare come valore della variabile una funzione anonima creata usando la parola chiave function, 
    - seguita da un insieme di parentesi tonde contenenti eventuali parametri, 
    e da un insieme di parentesi graffe `{}` che racchiudono il corpo della funzione.

Per invocare una function expression, scrivi il nome della variabile in cui la funzione è memorizzata, seguito da parentesi tonde che contengono eventuali argomenti passati alla funzione.
calculateArea(argument1, argument2)

ATTENZIONE: A differenza delle dichiarazioni di funzione (function declarations), le function expressions non vengono sottoposte a hoisting, quindi non possono essere chiamate prima di essere definite.

================================================================
Differenza ta le function declaration e le function expressions
================================================================
La differenza principale tra function declarations e 
function expressions riguarda hoisting, flessibilità e contesto d’uso, 
e ciascuna ha vantaggi specifici a seconda della situazione.

1. Function Declaration 
function greet() {
    console.log("Hello!");
}
Caratteristiche principali:

    - Hoisting: le dichiarazioni di funzione vengono “sollevate” all’inizio del loro scope. 
    - Questo significa che puoi chiamare la funzione prima che venga definita nel codice:
        sayHi(); // Funziona!
        function sayHi() {
            console.log("Hi!");
        }

    Buone per funzioni principali o generali che vuoi siano disponibili in tutto lo scope.

    Più leggibili e chiare quando definisci funzioni “canoniche”.

Quando usarle:

    !Quando vuoi una funzione disponibile prima della sua definizione.

    !Quando la funzione è una parte importante del flusso principale del programma.

2. Function Expressions
const greet = function() {
    console.log("Hello!");
};

Oppure ES6 arrow function:
const greet = () => {
    console.log("Hello!");
};

Caratteristiche principali:

    - Non vengono **hoistate:**
        !quindi devono essere definite prima di essere chiamate.

    !- Possono essere assegnate a variabili, passate come argomenti ad altre funzioni o restituite da altre funzioni.

    !- Possono essere anonime o avere un nome (più raro).

Quando usarle:

    - Quando vuoi passare la funzione come valore (callback, parametri, return di altre funzioni).

    - Quando vuoi creare scope locale della funzione (ad esempio all’interno di un blocco).

    - Per creare arrow functions, che hanno un comportamento particolare con `this` ( l’oggetto corrente che sta “invocando” il metodo.).

In sintesi: 
    !- Usa declaration per funzioni principali e generali.

    !- Usa expression quando vuoi passare la funzione come dato, creare callback, o sfruttare arrow function.

*/

// Dichiaro una function expression con sintassi ES6
const plantNeedsWater = (day)=>{
    // controllo che il valore di day sia "mercoledì"
    if (day==='Wednesday'){
        // se si ritorno true
        return true
    }else{
        // ALtrimenti ritorno false
        return false
    }
}
// Invoco la funzione e la passo come argomento del console.log() per stampare il suo ritorno
console.log(plantNeedsWater('Tuesday'));  //Output: false


/* 
========================
Arrow functions
========================
ES6 ha introdotto la sintassi delle arrow function:
    un modo più breve di scrivere le funzioni usando la speciale notazione “fat arrow” `() =>`.

Le arrow function eliminano la necessità di digitare la parola chiave function ogni volta che creiamo una funzione. 
Invece, prima si inseriscono i parametri tra le parentesi `()`, 
e poi si aggiunge una freccia `=>` che punta al corpo della funzione racchiuso tra `{ }`, in questo modo:

const rectangleArea = (width, height) => {
    let area = width * height;
    return area;
};

È importante familiarizzare con i diversi modi di scrivere le funzioni, 
poiché è probabile che incontreremo ciascuno di essi leggendo altri codici JavaScript.

Le arrow functions sono spesso usate come funzioni anonime annidate o come callback, ad esempio in map, filter, setTimeout, ecc.

Il loro punto di forza è che ereditano il` this`(l’oggetto corrente che sta “invocando” il metodo) dal contesto esterno, cosa utile nelle funzioni annidate.

È simile alle lambda di Python, ma con più potere perché può avere anche più righe e non è limitata a un’espressione singola.

Inoltre anche le arrow function permettono di scrivere funzioni brevi in una sola riga:
const square = x => x * x;

Ma non significa necessariamente che non siano riutilizzabili: 
    !- puoi assegnarle a variabili o esportarle come normali funzioni.

const greet = name => `Hello, ${name}!`;
console.log(greet('Marco')); // "Hello, Marco!"

Quindi, in termini di riusabilità, non si perde nulla rispetto a una function expression tradizionale. 
La vera limitazione è più sul comportamento di `this` e arguments.

In sintesi: 
    - sono ideali per funzioni brevi, callback, o per catturare il contesto this del scope esterno, 
    - ma possono comunque essere riutilizzate se le assegni a una variabile o le esporti da un modulo.

*/

// Cambio la funzione `plantNeedsWater` usando l'arrow function 
const plantNeedWater = (day)=>{
    if (day==='Wednesday'){
    return true;
    }else{return false;}
}; 



/* 
==============================
Concise Body Arrow Functions
==============================
JavaScript fornisce anche diversi modi per rifattorizzare la sintassi delle arrow function. 
La forma più compatta della funzione è nota come **concise body**. 
Esploreremo alcune di queste tecniche di seguito:

1. Le funzioni che accettano un solo parametro non necessitano di racchiudere quel parametro tra parentesi. 
Tuttavia, se la funzione prende zero o più parametri, le parentesi sono obbligatorie.

Es: 
1.1. Zero parametri 
const functionName=()=>{...};

1.2. Un solo parametro
const functionName = paramOne =>{...}

1.3. Due o più parametri 
const functionName = (paramOne, paramTwo) => {...}


2. Un corpo di funzione composto da un singolo blocco su una riga non necessita delle parentesi graffe. 
Senza le parentesi graffe, ciò che quella riga valuta verrà automaticamente ritornato. 
Il contenuto del blocco deve seguire immediatamente la freccia =>, e la parola chiave return può essere rimossa. 
?Questo è noto come return implicito.

Esempio: 
2.1 single-line block 
    const sumNumbers = number => number + number; 

2.2 Multi-line Block 
    const sumNumbers = numbers =>{
        const sum = number + number; 
        return sum 
    }


Quindi una funzione del genere: 
const squareNum = (num) => {
    return num * num;
};

La si può rifattorizzare così: 
    const squareNum = num => num * num;


Nota: 
    - Le parentesi attorno a `num` sono state rimosse, poiché c’è un solo parametro.

    - Le parentesi graffe `{ }` sono state rimosse, 
        dato che la funzione è composta da un blocco su una sola riga.

    - La parola chiave return è stata rimossa, 
        sempre perché la funzione consiste in un blocco su una sola riga.
*/


// Dichiaro funzione usando l'arrow function e il body concise
const plantWater = day =>day === 'Wednesday' ? true : false;