/* 
=============================
Blocchi e Scope
============================
Prima di approfondire il concetto di scope, 
dobbiamo prima parlare dei blocchi.

Abbiamo già visto l’uso dei blocchi all’interno delle
funzioni
e delle istruzioni
if.

!Un blocco è il codice racchiuso tra parentesi graffe { }.
I blocchi ci permettono di raggruppare una o più istruzioni e rappresentano un elemento strutturale importante nel nostro codice.

Una funzione contiene un blocco di codice come proprio corpo, ad esempio:
const logSkyColor = () => {
    let color = 'blue'; 
    console.log(color); // blue 
}

Osserva che il corpo della funzione è in realtà un blocco di codice.

Guarda invece il blocco in un’istruzione if:

if (dusk) {
    let color = 'pink';
    console.log(color); // pink
}

*/


const city = 'New York City';

function logCitySkyline(){
    let skyscraper = 'Empire State Building';
    return 'The stars over the ' + skyscraper + ' in ' + city;
}
console.log(logCitySkyline())

// Da notare come nel console.log() riusciamo ad accedere sia alla variaible globale che a quella locale dentro la funzione 


/* 
============================
Global Scope
==========================
Lo scope è:
    !il contesto in cui le nostre variabili vengono dichiarate. 
    ?Pensiamo allo scope in relazione ai blocchi perché le variabili possono esistere sia all’esterno sia all’interno di questi blocchi.

Nello scope globale:
    !- le variabili sono dichiarate al di fuori dei blocchi. 
    Queste variabili sono chiamate variabili globali. 
    !- Poiché non sono vincolate all’interno di un blocco, possono essere accessibili da qualsiasi parte del programma, inclusi i blocchi.

Osserviamo un esempio di scope globale:
const color = 'blue';

const returnSkyColor = () => {
    return color; // blue 
};

console.log(returnSkyColor()); // blue
Anche se la variabile color è definita al di fuori della funzione, può comunque essere accessibile all’interno della funzione returnSkyColor().
*/

/* const satellite = "The Moon"; 
const galaxy = "The Milky Way"; 
const stars = "North Star"; 

function callMyNightSky(){
    return 'Night Sky: ' + satellite + ', ' + stars + ', and ' + galaxy;
}
console.log(callMyNightSky()); */




/* 
=====================
Block Scope
=====================

Il prossimo contesto che analizzeremo è lo scope di blocco. 
Quando una variabile viene definita all’interno di un blocco:
    !essa è accessibile solo dal codice contenuto tra le parentesi graffe {}. 
    !Diciamo che una variabile ha block scope perché è disponibile esclusivamente alle linee di codice presenti in quel blocco.

Le variabili dichiarate con block scope sono chiamate variabili locali:
    !perché sono utilizzabili soltanto dal codice che appartiene allo stesso blocco.

Lo scope di blocco funziona in questo modo:
const logSkyColor = () => {
    let color = 'blue'; 
    console.log(color); // Prints "blue"
};

logSkyColor(); // Prints "blue"
console.log(color); // throws a ReferenceError


Osserva quanto segue:

- Definiamo una funzione logSkyColor().

- All’interno della funzione, la variabile color è disponibile esclusivamente all’interno delle parentesi graffe della funzione.

- Se tentiamo di stampare la stessa variabile al di fuori della funzione, viene generato un ReferenceError.
*/

// Dichiaro funzione 
// function logVisibleLightWaves(){
//     // Dentro la funzione dichiaro una variabile di tipo stringa
//     const lightWaves = 'Moonlight'; 
//     // Stampo in console il valore della variabile 
//     console.log(lightWaves);
// };

// Difatti quando invoco la funzione mi si stampa in console il valore della variabile lightWaves
// logVisibleLightWaves();

//console.log(lightWaves);  //Output: ReferenceError: lightWaves is not defined

/* 
===========================================
Inquinamento dello scope (Scope Pollution)
===========================================

Potrebbe sembrare una buona idea rendere sempre accessibili a livello globale le variabili, 
ma avere troppe variabili globali può causare problemi all’interno di un programma.

Quando dichiariamo variabili globali, 
esse finiscono nel global namespace. 
Il global namespace:
    !permette alle variabili di essere accessibili da qualsiasi parte del programma. 
    !Queste variabili rimangono in memoria fino alla fine dell’esecuzione del programma, il che significa che il namespace globale può riempirsi molto rapidamente.

Il scope pollution si verifica quando abbiamo troppe variabili nel namespace globale oppure quando riutilizziamo variabili in scope differenti. 
Lo scope pollution rende difficile tenere traccia delle variabili e può esporci a potenziali errori. 
Ad esempio, variabili con scope globale possono entrare in conflitto con variabili più locali, causando comportamenti inaspettati nel nostro codice.

Consideriamo un esempio di scope pollution per capire come evitarla:

let num = 50;

const logNum = () => {
    num = 100; // Nota questa riga
    console.log(num);
};

logNum();       // Stampa 100
console.log(num); // Stampa 100


Osserviamo che:

- Abbiamo una variabile num.

- All’interno della funzione logNum(), volevamo dichiarare una nuova variabile, ma abbiamo dimenticato di usare la keyword let.

- Quando chiamiamo logNum(), num viene riassegnata a 100.

- La riassegnazione all’interno di logNum() modifica la variabile globale num.

- Anche se la riassegnazione è consentita e non genera errori, 
    se useremo num in seguito, useremo inconsapevolmente il nuovo valore.

Pur essendo importante comprendere cosa sia lo scope globale, è una buona pratica evitare, quando possibile, 
    di definire variabili nello scope globale.
*/
const satellite = 'The Moon';
const galaxy = 'The Milky Way';
let stars = 'North Star';
// Dentro la funzione, assegno alla variabile stars il valore 'Sirius
const callMyNightSky = () => {
    stars = 'Sirius';
	return 'Night Sky: ' + satellite + ', ' + stars + ', ' + galaxy;
};

console.log(callMyNightSky()); //Output; Night Sky: The Moon, Sirius, The Milky Way
// Ora al di fuori della funzione loggiamo la variabile stars
console.log(stars); //Output: Sirius


/* 
===========================
Esercitare il good scoping
===========================

Considerate le difficoltà legate alle variabili globali e alla scope pollution, 
!è opportuno seguire le buone pratiche che prevedono di limitare il più possibile l’ambito di visibilità delle variabili tramite il block scope.

Limitare strettamente lo scope delle variabili migliora il codice in diversi modi:

1. Rende il codice più leggibile, poiché i blocchi organizzano la logica in sezioni distinte.

2. Rende il comportamento del programma più chiaro, dato che risulta evidente quali variabili appartengano a una determinata parte del codice, 
    senza doverle inseguire riga per riga.

3. Rende il codice più manutenibile, poiché favorisce la modularità.

4. Consente di risparmiare memoria, 
    poiché le variabili con block scope cessano di esistere al termine dell’esecuzione del blocco.

Ecco un altro esempio di funzionamento del block scope, definito all’interno di un blocco if:
const logSkyColor = () => {
    const dusk = true;
    let color = 'blue'; 
    if (dusk) {
        let color = 'pink';
        console.log(color); // Stampa "pink"
    }
    console.log(color); // Stampa "blue"
};

console.log(color); // Genera un ReferenceError


Osserviamo che:

- All’interno della funzione logSkyColor(), creiamo una variabile color.

- Subito dopo lo statement if, apriamo un nuovo blocco { }, 
    in cui dichiariamo una nuova variabile color tramite let, 
    assegnandole un valore quando la condizione risulta vera.

- All’interno del blocco if, 
    la variabile color assume il valore 'pink', 
    mentre al di fuori del blocco, ma sempre all’interno della funzione, 
    la stessa variabile contiene il valore 'blue'.


- Nell’ultima riga tentiamo di stampare il valore di color al di fuori sia dello statement if sia della definizione della funzione logSkyColor(). 
    Ciò genera un ReferenceError, poiché color esiste soltanto all’interno di quei due blocchi e non è mai stata definita nello scope globale.


- Sebbene si faccia uso corretto del block scope, 
    si continua comunque a inquinare lo spazio dei nomi utilizzando due volte la stessa denominazione della variabile. 
    Una pratica migliore consisterebbe nel rinominare la variabile interna al blocco.

Il block scope rappresenta uno strumento estremamente efficace in JavaScript, poiché consente di definire variabili in modo preciso evitando di inquinare lo scope globale. 
Se una variabile non ha motivo di esistere al di fuori di un blocco, non dovrebbe farlo.


*/
// Aggiungere un if statement dentro la funzione per controllare se il valore di region e 'The Arctic"

const logVisibleLightWaves = () => {
  let lightWaves = 'Moonlight';
	let region = 'The Arctic';
  // Add if statement here:
    // Dentro il blocco if definire una nuova variabile lightWaves (lightWaves = 'Northern Lights')
    if (region === 'The Arctic'){
        let lightWaves = 'Northern Lights';
        // Loggare questa variabile 
        console.log(lightWaves)
        console.log(region);
    }else{
        console.log(region)
    }
  console.log(lightWaves);
};

logVisibleLightWaves(); //Output: Northern Lights, The Arctic, Moonlight


