/* 
========================
Introduzione
=======================

È arrivato il momento di approfondire la struttura di base che permea quasi ogni aspetto della programmazione in JavaScript:
    - gli oggetti.

Probabilmente hai già più familiarità con gli oggetti di quanto pensi, perché JavaScript “ama” gli oggetti! 
Molti componenti del linguaggio, infatti, sono oggetti a livello interno, e persino le parti che non lo sono 
— come le stringhe o i numeri — possono comunque comportarsi come oggetti in determinate situazioni.

In JavaScript esistono solo otto tipi fondamentali di dati, e sette di questi sono tipi primitivi:
string, number, boolean, null, undefined, symbol e bigint.
Con l’ottavo tipo, object, possiamo creare strutture molto più complesse. 
Possiamo utilizzare gli oggetti JavaScript per modellare elementi del mondo reale, come un pallone da basket, oppure per costruire le strutture dati che rendono possibile il web.

Nel loro nucleo, gli oggetti JavaScript sono contenitori di dati e funzionalità correlate, ma questa loro apparente semplicità risulta estremamente potente nella pratica. 
Hai sfruttato il potere degli oggetti fin dall’inizio, ma ora è il momento di comprenderne il funzionamento interno e iniziare a creare oggetti personalizzati.



=================================
Creazione di Object Literals
================================
Gli oggetti possono essere assegnati a delle variabili esattamente come qualsiasi altro tipo di dato in JavaScript. 
Per definire un object literal utilizziamo le parentesi graffe {}:

let spaceship = {}; // spaceship è un oggetto vuoto


Possiamo riempire un oggetto con dati non ordinati. 
!Questi dati sono organizzati in coppie chiave–valore (key–value pairs), come i dizionari di python.
Una key è simile al nome di una variabile: 
    !- fa riferimento a una posizione di memoria che contiene un valore.

!La value associata a una key può essere di qualsiasi tipo di dato: 
    ?- incluse funzioni o perfino altri oggetti.

Per creare una coppia chiave–valore, scriviamo:

il nome della chiave (identificatore),

seguito da due punti :,

e poi il valore.

Ogni coppia chiave–valore all’interno di un oggetto è separata da una virgola.

Le chiavi sono considerate stringhe, ma se una chiave non contiene caratteri speciali (come spazi), JavaScript consente di omettere le virgolette.

Esempio:

/ Un object literal con due coppie chiave–valore
let spaceship = {
  'Fuel Type': 'diesel',
  color: 'silver'
};


In questo esempio, l’oggetto spaceship ha due proprietà:

"Fuel Type" → 'diesel'
!(le virgolette sono necessarie perché il nome contiene uno spazio)

color → 'silver'

Ora possiamo iniziare a creare i nostri oggetti!

*/
const fasterShip = {
    'Fuel Type': 'Turbo Fuel',
    color: 'silver'
}


/* 
=====================================
Accedere alle proprietà
=====================================

Esistono due modi per accedere alle proprietà di un oggetto. 
Iniziamo dal primo metodo: la dot notation (.).

Abbiamo già utilizzato la dot notation per accedere alle proprietà e ai metodi degli oggetti integrati e delle istanze dei tipi di dato:

'hello'.length; // Restituisce 5


Con la dot notation, scriviamo:

    - il nome dell'oggetto,

    - seguito dal punto .,

    - e poi il nome della proprietà (chiave).

Esempio:

let spaceship = {
  homePlanet: 'Earth',
  color: 'silver'
};

spaceship.homePlanet; // Restituisce 'Earth'
spaceship.color;      // Restituisce 'silver'


Se proviamo ad accedere a una proprietà che non esiste nell’oggetto, 
il risultato sarà:

spaceship.favoriteIcecream; // Restituisce undefined


Ora possiamo esercitarci nell’uso della dot notation sugli oggetti!


*/
// Oggetto spaceship
let spaceship = {
    homePlanet: 'Earth',
    color: 'silver',
    'Fuel Type': 'Turbo Fuel',
    numCrew: 5,
    flightPath: ['Venus', 'Mars', 'Saturn']
};

const crewCount = spaceship.numCrew;
const planetArray = spaceship.flightPath; 
console.log(`Valore della proprieta \'numCrew\': ${crewCount}.
\n Valore della proprietà \'flightPath\': ${planetArray}`); 


/* 
==================================================
Bracket notation(notazione tra parentesi quadre)
==================================================
Il secondo modo per accedere al valore di una chiave consiste nell’utilizzare la bracket notation (notazione tra parentesi quadre), [ ].

Abbiamo già utilizzato la bracket notation per indicizzare un array:

['A', 'B', 'C'][0]; // Restituisce 'A'


Per utilizzare la bracket notation per accedere alla proprietà di un oggetto:
    !inseriamo il nome della proprietà (la chiave) tra parentesi quadre come stringa.

È necessario usare la bracket notation quando accediamo a chiavi che non sono nomi di identificatori validi 
(ad esempio chiavi che iniziano con un numero, contengono spazi o caratteri speciali). 
Senza bracket notation in questi casi, il codice genererebbe un errore.

let spaceship = {
    'Fuel Type': 'Turbo Fuel',
    'Active Duty': true,
    homePlanet: 'Earth',
    numCrew: 5
};
spaceship['Active Duty'];    // Restituisce true
spaceship['Fuel Type'];      // Restituisce 'Turbo Fuel'
spaceship['numCrew'];        // Restituisce 5
spaceship['!!!!!!!!!!!!!!!']; // Restituisce undefined


Con la bracket notation è anche possibile utilizzare una variabile all’interno delle parentesi per selezionare dinamicamente le chiavi di un oggetto. 
Questo può essere particolarmente utile quando si lavora con le funzioni:

let returnAnyProp = (objectName, propName) => objectName[propName];

returnAnyProp(spaceship, 'homePlanet'); // Restituisce 'Earth'


?Se provassimo a scrivere la funzione returnAnyProp() usando la dot notation (objectName.propName), il computer cercherebbe una chiave letterale chiamata 'propName' sull’oggetto, anziché interpretare il valore contenuto nella variabile propName.

Esercitiamoci ora a utilizzare la bracket notation per accedere alle proprietà!

*/
let anotherSpaceship = {
    'Fuel Type' : 'Turbo Fuel',
    'Active Mission' : true,
    homePlanet : 'Earth', 
    numCrew: 5
};
let propName =  'Active Mission';
let isActive = anotherSpaceship['Active Mission'];
console.log(anotherSpaceship[propName]); //Output: true



/* 
=======================================
Assegnazione delle proprietà
=======================================
Una volta definito un oggetto, 
non siamo vincolati a tutte le proprietà che abbiamo scritto.
Gli oggetti sono mutabili: 
    !- cioè possiamo modificarli anche dopo la loro creazione.

Possiamo usare sia la dot notation (.),
sia la bracket notation ([]) insieme all’operatore di assegnazione (=) per:

    - aggiungere nuove coppie chiave–valore a un oggetto, 

    - modificare una proprietà esistente.

Con l’assegnazione di proprietà possono verificarsi due casi:

    !- Se la proprietà esiste già sull’oggetto, il suo valore precedente verrà sostituito con il nuovo valore assegnato.

    !- Se la proprietà non esiste, verrà aggiunta una nuova proprietà all’oggetto.

È importante sapere che, 
anche se non possiamo riassegnare un oggetto dichiarato con const, 
possiamo comunque mutarlo:
    !- cioè possiamo aggiungere nuove proprietà o modificare quelle esistenti.

Esempio:

const spaceship = {type: 'shuttle'};
spaceship = {type: 'alien'}; // TypeError: assegnamento a variabile costante
spaceship.type = 'alien';     // Modifica il valore della proprietà 'type'
spaceship.speed = 'Mach 5';   // Crea una nuova proprietà 'speed' con valore 'Mach 5'


Possiamo anche rimuovere una proprietà da un oggetto usando l’operatore delete:

const spaceship = {
  'Fuel Type': 'Turbo Fuel',
  homePlanet: 'Earth',
  mission: 'Explore the universe' 
};

delete spaceship.mission;  // Rimuove la proprietà 'mission'

*/
// Riassegnamo il valore della propeità 'color' dell'oggetto spaceship cosi da avere un valore di 'glorious gold'
// spaceship = {color: 'glorious gold'}; 
// Accedo alla proprietà color e gli assegno il valore 'glorious gold';
spaceship['color'] = 'glorious gold';

console.log(`Accedendo alla proprietà \'color\' con le bracket notation ([]): ${spaceship['color']}`);
console.log(`Accedendo alla proprietà \'color\' con la dot notation (.): ${spaceship.color}`);
// Aggiungo proprietà numEngines con un range di valori tra 1 e 10
spaceship.numEngines = 5;
console.log(`Accedendo alla proprietà \'numEngines\': ${spaceship['numEngines']} `);

// Aggiungo la proprietà 'Secret Mission'
spaceship['Secret Mission'] = 'Discover life outside of Earth.'
console.log(spaceship);
// Cancello la proprietà 'Secret Mission'
delete spaceship['Secret Mission'];
console.log(spaceship['Secret Mission']); //Output: undefined
console.log(spaceship);


/* 
=======================
I metodi degli oggetti
=======================

!Quando i dati memorizzati in un oggetto sono una funzione, li chiamiamo metodo.
Una proprietà indica ciò che un oggetto ha, 
!mentre un metodo indica ciò che un oggetto fa.

I metodi degli oggetti ti sembrano familiari? È perché li stiamo usando continuamente!
Ad esempio, console è un oggetto globale di JavaScript e .log() è un metodo di quell’oggetto. Anche Math è un oggetto globale, e .floor() è un suo metodo.

Possiamo includere metodi nei nostri oggetti letterali creando coppie chiave-valore ordinarie separate dai due punti. La chiave diventa il nome del metodo, mentre il valore è una funzione anonima.

const alienShip = {
  invade: function () { 
    console.log('Hello! We have come to dominate your planet. Instead of Earth, it shall be called New Xaculon.')
  }
};


Con la nuova sintassi dei metodi introdotta in ES6:
  !- possiamo omettere i due punti e la parola chiave function:

const alienShip = {
  invade () { 
    console.log('Hello! We have come to dominate your planet. Instead of Earth, it shall be called New Xaculon.')
  }
};


I metodi degli oggetti vengono invocati:
  - aggiungendo il nome dell’oggetto, 
  - seguito dall’operatore punto, 
  - dal nome del metodo e dalle parentesi:

alienShip.invade(); 
/ Stampa: 'Hello! We have come to dominate your planet. Instead of Earth, it shall be 
*/


let retreatMessage = 'We no longer wish to conquer your planet. It is full of dogs, which we do not care for.';

const alienShip ={
  name: "Alien",
  retreat (){
    console.log(retreatMessage)
  },
  takeOff(){
    console.log('Spim... Borp... Glix... Blastoff!')
  }
};

alienShip.retreat(); 
alienShip.takeOff(); 




/* 
==============================
Oggetti annidati
==============================

Nel codice delle applicazioni, gli oggetti sono spesso annidati: 
  - un oggetto può contenere al suo interno un altro oggetto come proprietà, 
  - e questo può a sua volta contenere una proprietà che è un array di ulteriori oggetti,
  - e così via.

Nel nostro oggetto spaceship, vogliamo una proprietà crew (equipaggio). 
Questa conterrà tutti i membri dell’equipaggio che svolgono un ruolo importante sul veicolo. 
Ogni membro dell’equipaggio è a sua volta un oggetto. 
Hanno proprietà come name e degree, 
e ciascuno possiede metodi specifici basati sul proprio ruolo. 
Possiamo inoltre annidare altri oggetti in spaceship, come un telescopio, 
oppure inserire dettagli riguardanti i computer della nave dentro un oggetto padre nanoelectronics.

const spaceship = {
  telescope: {
    yearBuilt: 2018,
    model: '91031-XLT',
    focalLength: 2032 
  },
  crew: {
    captain: { 
      name: 'Sandra', 
      degree: 'Computer Engineering', 
      encourageTeam() { console.log('We got this!') } 
    }
  },
  engine: {
    model: 'Nimbus2000'
  },
  nanoelectronics: {
    computer: {
      terabytes: 100,
      monitors: 'HD'
    },
    'back-up': {
      battery: 'Lithium',
      terabytes: 50
    }
  }
}; 


Possiamo concatenare gli operatori per accedere alle proprietà annidate. 
È necessario prestare attenzione a quale operatore utilizzare a ogni livello. 
!Può essere utile immaginare di essere il computer e valutare ogni espressione da sinistra verso destra, 
!così ogni passaggio diventerà più gestibile.

spaceship.nanoelectronics['back-up'].battery; // Returns 'Lithium'


Nel codice precedente:

?Il computer valuta spaceship.nanoelectronics:
  !che restituisce un oggetto contenente gli oggetti back-up e computer.

!Si accede all’oggetto back-up aggiungendo ['back-up'].

L’oggetto back-up contiene la proprietà battery, 
a cui accediamo tramite .battery, ottenendo il valore memorizzato: 'Lithium'.

*/
let AnotherYetSpaceship = {
  passengers: [{id: 1, nome:"Mario",destinazione:"Marte"},{id:2, nome:"Erica", destinazione: "Giove" }],
  telescope: {
    yearBuilt: 2018,
    model: "91031-XLT",
    focalLength: 2032 
  },
  crew: {
    captain: { 
      name: 'Sandra', 
      degree: 'Computer Engineering', 
      encourageTeam() { console.log('We got this!') },
      'favorite foods': ['cookies', 'cakes', 'candy', 'spinach'] }
  },
  engine: {
    model: "Nimbus2000"
  },
  nanoelectronics: {
    computer: {
      terabytes: 100,
      monitors: "HD"
    },
    'back-up': {
      battery: "Lithium",
      terabytes: 50
    }
  }
}; 

let capFave = AnotherYetSpaceship.crew.captain['favorite foods'][0];
console.log(capFave);
let firstPassenger = AnotherYetSpaceship.passengers[0]; 
console.log(firstPassenger); 



/* 
=========================
Passati per riferimento
========================
Gli oggetti sono passati per riferimento. 
!Ciò significa che quando passiamo a una funzione un argomento che è una variabile contenente un oggetto, 
!il computer interpreta il nome del parametro come un riferimento allo spazio di memoria in cui quell’oggetto è conservato. 
!Di conseguenza, le funzioni che modificano le proprietà di un oggetto lo mutano in modo permanente (anche quando l’oggetto è assegnato a una variabile dichiarata con const).


/ l'oggetto spaceship è un oggetto memorizzato in un certo spazio di memoria 
const spaceship = {
  homePlanet : 'Earth',
  color : 'silver'
};


/ 
/ obj è una variabile che punta al riferimento di memoria dell'oggetto spaceship

let paintIt = obj => {
  / difatti per accedere alla proprietà color si usa nomeRefernce.proprietà
  obj.color = 'glorious gold'
};

/ quindi quando si chiama la funzione paintIt(spaceship) il parametro obj: 
/ diventa il riferimento allo stesso oggetto, quindi punta allo stesso spazio di memoria di spaceship. 
/ Quindi obj (o qualsiasi nome con cui si voglia chiamare i parametri) non punta a una proprità specifica dell'oggetto
/ ma punta all'intero oggetto(in questo caso spaceship).


obj → riferimento allo stesso oggetto a cui punta spaceship

obj.color = 'glorious gold' modifica la proprietà all’interno dello stesso oggetto in memoria
paintIt(spaceship);

spaceship.color // Returns 'glorious gold'


La funzione paintIt() ha modificato in modo permanente la proprietà color dell’oggetto spaceship. 
Tuttavia, la riassegnazione della variabile spaceship non funziona allo stesso modo:
!Passare un oggetto a una funzione NON significa passare la variabile, ma solo il riferimento all’oggetto.


let spaceship = {
  homePlanet : 'Earth',
  color : 'red'
};


La variabile spaceship contiene un riferimento a un oggetto in memoria.

spaceship → (puntatore) → oggetto A
{ homePlanet: "Earth", color: "red" }


Con questa funzione volgiamo che il parametro obj riceva una copia del riferimento in memoria di spaceship 
Quindi anche obj  per ora punta a un oggetto A 

Variabile	      A cosa punta?
spaceship	       oggetto A
obj	             oggetto A

Come abbiamo detto prima; cosi si ha la copia della reference di memoria 
non la variabile in memoria 
Quindi: 
  - La funzione NON può modificare la variabile spaceship, 
  può solo usare il riferimento al suo oggetto.

let tryReassignment = obj => {
  / Qui invece stiamo modificando la copia della reference di memoria dell'oggetto A: 
    / in questo modo stai modificando la variabile obj facendola puntare a un nuovo oggetto B.
  / a questo punto: 
    / spaceship continua a puntare all 'oggetto A (oggetto originale) 
    / obj, invece punta a un nuovo oggetto in memoria (alias oggetto B)
  obj = {
    identified : false, 
    'transport type' : 'flying'
  }

  / Quindi obj punta a un nuovo oggetto B in memoria 
  / E quindi le modifiche non hanno alcun effetto sulla variaible spaceship fuori dalla funzione 
  / difatti il console.log stampa  le modifiche effetuate  sull'oggetto B non sull'oggetto A 
  / Questo perchè la funzione tryReassignment non conosce più la variabile spaceship,
  / ma conosce solo la variabile locale obj
  console.log(obj); 
  / Stampa { 'identified': false, 'transport type': 'flying' }
};
 
tryReassignment(spaceship); 
/ Il tentativo di riassegnazione non funziona.
spaceship; 
/ Restituisce ancora { homePlanet: 'Earth', color: 'red' }
 
Quindi in sintesi dentro la funzione si può modificare l'oggetto puntato 
es: obj.color = "blue"; 
ma non si può cambiare a quale oggetto la variabile originale (spaceship) punta
Perché passi il riferimento all’oggetto,
non la variabile che contiene il riferimento.


Riassumendo: 
1. Quando chiami tryReassignment(spaceship)

La variabile obj riceve una copia della reference di spaceship.

Quindi all’inizio:

obj  --->  [oggetto spaceship]
spaceship ---> [lo stesso oggetto]


Entrambe puntano allo stesso oggetto in memoria.
Per questo, se tu avessi scritto:

obj.color = "blue";


avresti modificato spaceship.

2. Quando fai la riassegnazione interna:
obj = {
  identified: false,
  'transport type': 'flying'
}


stai cambiando solo la variabile obj, non l’oggetto originale.

Dopo questa riga, la situazione diventa:

obj  --->  [nuovo oggetto]
spaceship ---> [vecchio oggetto]


Hai semplicemente fatto in modo che obj punti a un nuovo oggetto,
ma non stai toccando la variabile esterna spaceship.

Mentre: 
spaceship = {
  identified : false, 
  'transport type': 'flying'
}; 
/ La riassegnazione diretta funziona normalmente.

Analisi di ciò che è accaduto

L’oggetto spaceship è stato dichiarato con let. 
Questo permette di riassegnarlo a un nuovo oggetto senza problemi.

Quando abbiamo provato a fare la stessa cosa all’interno di una funzione progettata per riassegnare l’oggetto ricevuto, 
la riassegnazione non ha avuto effetto (anche se il console.log() stampava l’oggetto atteso).

Quando spaceship è stato passato alla funzione, il parametro obj è diventato un riferimento allo spazio di memoria dell’oggetto contenuto in spaceship, 
ma non alla variabile spaceship stessa.
Questo perché obj è una variabile indipendente, appartenente alla funzione tryReassignment(), che non conosce l’esistenza della variabile esterna spaceship.

Quando abbiamo effettuato la riassegnazione dentro tryReassignment(), la variabile obj ha iniziato a riferirsi a un nuovo oggetto ({ identified: false, ... }), mentre la variabile esterna spaceship è rimasta invariata.

*/

let spaceship2 = {
  'Fuel Type' : 'Turbo Fuel',
  homePlanet : 'Earth'
};

console.log(spaceship2); 

let greenEnergy = obj=>{
  obj["Fuel Type"] = 'avocado oil'; 

}

let remotelyDisable = prop =>{
  prop.disabled = true
}; 


greenEnergy(spaceship2); 
remotelyDisable(spaceship2);
console.log(spaceship2);



/* 
===============================
Looping Through Objects
==============================
I loop sono strumenti di programmazione che ripetono un blocco di codice finché una certa condizione non viene soddisfatta.
Hai già imparato a iterare sugli array utilizzando il loro indice numerico, 
ma le coppie chiave-valore degli oggetti non sono ordinate!
Per questo motivo JavaScript ci offre un’alternativa per scorrere gli oggetti: 
la sintassi for…in.

!for...in esegue un blocco di codice per ogni proprietà di un oggetto.

Esempio
let spaceship = {
  crew: {
    captain: { 
      name: 'Lily', 
      degree: 'Computer Engineering', 
      cheerTeam() { console.log('You got this!') } 
    },
    'chief officer': { 
      name: 'Dan', 
      degree: 'Aerospace Engineering', 
      agree() { console.log('I agree, captain!') } 
    },
    medic: { 
      name: 'Clementine', 
      degree: 'Physics', 
      announce() { console.log(`Jets on!`) } 
    },
    translator: {
      name: 'Shauna', 
      degree: 'Conservation Science', 
      powerFuel() { console.log('The tank is full!') } 
    }
  }
}; 

/ for...in
for (let crewMember in spaceship.crew) {
  console.log(`${crewMember}: ${spaceship.crew[crewMember].name}`);
}

Spiegazione

Il ciclo for...in:
  !eseguirà un’iterazione per ciascuna proprietà dell’oggetto spaceship.crew.
  !In ogni iterazione, la variabile crewMember conterrà una delle chiavi dell’oggetto spaceship.crew.

Questo ci permette di stampare l’elenco dei ruoli del personale (captain, chief officer, ecc.) insieme ai relativi nomi.

*/


let spaceship3 = {
    crew: {
    captain: { 
        name: 'Lily', 
        degree: 'Computer Engineering', 
        cheerTeam() { console.log('You got this!') } 
        },
    'chief officer': { 
        name: 'Dan', 
        degree: 'Aerospace Engineering', 
        agree() { console.log('I agree, captain!') } 
        },
    medic: { 
        name: 'Clementine', 
        degree: 'Physics', 
        announce() { console.log(`Jets on!`) } },
    translator: {
        name: 'Shauna', 
        degree: 'Conservation Science', 
        powerFuel() { console.log('The tank is full!') } 
        }
    }
}; 


for (let crewMember in spaceship3.crew){
  console.log(`${crewMember}: ${spaceship3.crew[crewMember].name}`)
}

for (let crewMember in spaceship3.crew){
  console.log(`${spaceship3.crew[crewMember].name}: ${spaceship3.crew[crewMember].degree}`)
}