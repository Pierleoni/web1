/* 
====================
La keyword this
====================
!Gli objects sono insiemi di dati e funzionalità correlate.
Conserviamo tale funzionalità all’interno di metodi, 
!che sono proprietà di un oggetto il cui valore è una funzione:

const goat = {
    dietType: 'herbivore',
    makeSound() {
        console.log('baaa');
    }
};


Nel nostro oggetto goat abbiamo un metodo .makeSound(). Possiamo invocarlo così:

goat.makeSound(); // Stampa "baaa"


Ottimo: abbiamo un oggetto goat che può stampare "baaa" sulla console.
Ora, supponiamo di voler aggiungere un nuovo metodo chiamato .diet() che stampi la proprietà dietType dell’oggetto.

const goat = {
  dietType: 'herbivore',
  makeSound() {
    console.log('baaa');
  },
  diet() {
    console.log(dietType);
  }
};
goat.diet();
/ Output: "ReferenceError: dietType is not defined"


Perché dietType non è definito, nonostante sia una proprietà dell’oggetto?
Perché all’interno del metodo .diet() non abbiamo automaticamente 
accesso alle altre proprietà dell’oggetto, 
se non tramite un riferimento esplicito all’oggetto stesso.

A questo serve la parola chiave this.
Se modifichiamo il metodo .diet() in modo da utilizzare this, 
allora funzionerà correttamente:

const goat = {
  dietType: 'herbivore',
  makeSound() {
    console.log('baaa');
  },
  diet() {
    console.log(this.dietType);
  }
};

goat.diet();
/ Output: "herbivore"


La parola chiave this: 
  !- fa riferimento all’oggetto che effettua la chiamata del metodo, consentendo l’accesso alle sue proprietà.
Nel nostro esempio, l’oggetto chiamante è goat: 
  !- usando this accediamo all’oggetto stesso e, 
  !- tramite la notazione a punto, alla sua proprietà dietType.


Quindi il this è un **riferimento dinamico** che viene determinato nel momento in cui una funzione viene chiamata, 
non quando viene definita.

In altre parole:

  !- Il valore di this dipende da chi chiama il metodo.

Quindi perché serve this negli oggetti 
Quando definisce un metodo dentro un oggetto, 
?tale funzione non conosce automaticamente il nome dell’oggetto contenitore.

Esempio:

const goat = {
  dietType: 'herbivore',
  diet() {
    console.log(this.dietType);
  }
};


La funzione diet() non sa che si trova dentro l’oggetto goat.
JavaScript non “inietta” automaticamente i nomi delle variabili dentro le funzioni.

Per accedere alle proprietà interne, 
la funzione deve sapere quale oggetto l’ha chiamata.

Ecco perché serve this.

Ma quindi come si determina il valore di this negli oggetti? 
Regola fondamentale:

?In un metodo chiamato con la notazione oggetto.metodo(), 
!this punta all’oggetto prima del punto.

Esempio:

goat.diet();


Qui l’oggetto chiamante è goat, quindi:

!this → goat

!this.dietType → 'herbivore'

✔ Cosa succede senza this?

Se scrivesse:

console.log(dietType);


?JavaScript cerca una variabile globale chiamata dietType.
Non la trova → ReferenceError.

!La funzione non sa che dovrebbe prelevare goat.dietType.

!Solo grazie a this può accedere alla proprietà dell’oggetto chiamante.


Esempio dettagliato  del “percorso” di this

Chiamata:

  goat.diet();


Passi interni:

  !JavaScript vede la struttura oggetto.metodo()

  !Prende l’“oggetto prima del punto” → goat

  !Imposta this = goat dentro la funzione

  !Esegue il corpo del metodo

this.dietType diventa goat.dietType

✔ Dimostrazione pratica: this cambia in base al chiamante
const goat = {
  dietType: 'herbivore',
  diet() {
    console.log(this.dietType);
  }
};

const cow = {
  dietType: 'grass',
  diet: goat.diet
};

goat.diet(); // herbivore
cow.diet();  // grass


❗ Lo stesso metodo, copincollato su due oggetti diversi, stampa valori diversi.
Perché?

!Perché this dipende dall’oggetto che effettua la chiamata, 
?non dalla posizione in cui il metodo è stato definito.

✔ Metafora semplice

Immagini che this sia come il pronome “io”.

Se lo dice Marco → significa Marco.

Se lo dice Luca → significa Luca.

Se lo dice Anna → significa Anna.

this non è fisso:
!prende il valore del soggetto che sta “parlando” (cioè invocando il metodo).

✔ Riepilogo essenziale

this è deciso durante l’esecuzione della funzione.

In un metodo di un oggetto, this = oggetto che invoca il metodo.

Serve per accedere alle proprietà interne dell’oggetto.

Senza this, le funzioni non hanno accesso diretto al “contenitore” in cui sono definite.

=================================================
Somiglianze tra this (JavaScript) e self (Python)
=================================================
Funzione concettuale identica:

Indicano l’oggetto che sta invocando il metodo.

Permettono di accedere alle proprietà dell’istanza (o dell’oggetto).

Rendono possibile distinguere tra variabili interne al metodo e attributi dell’oggetto.

Esempio Python:

class Goat:
    def __init__(self):
        self.diet_type = "herbivore"

    def diet(self):
        print(self.diet_type)


Esempio JavaScript:

const goat = {
  dietType: "herbivore",
  diet() {
    console.log(this.dietType);
  }
};


In entrambi i casi:

self → goat (in Python)

this → goat (in JavaScript)



La differenza fondamentale pero è che: 
  In python; 
    self è un normale parametro esplicito del metodo.

    Il programmatore lo scrive manualmente.

    Non cambia automaticamente.

  In JavaScript:

    this non è un parametro.

    Il suo valore viene deciso dinamicamente in base al tipo di chiamata (es. obj.metodo()).

    Può cambiare facilmente se il metodo perde il contesto.

Esempio JS in cui il contesto si perde:

const f = goat.diet;
f(); // this è undefined → errore


Questo non succederebbe mai in Python, perché self è passato esplicitamente.

✔ Conclusione

Concettualmente sì: 
  !this in JavaScript è equivalente a self in Python, 
  !perché entrambi rappresentano l’oggetto che effettua la chiamata.

Tecnicamente differiscono:

  !self è fisso, esplicito e controllato dal programmatore.

  !this è dinamico e dipendente dal modo in cui viene invocata la funzione.



  Perché self è fisso in Python 
In Python:

self è un semplice parametro del metodo.

Lo scrive il programmatore.

Non cambia mai automaticamente.

Esempio:

class A:
    def f(self):
        print(self)


Quando chiami:

obj = A()
obj.f()


Python riscrive la chiamata in questo modo:

A.f(obj)    # self = obj (fisso, esplicito)


👉 Conclusione:
!self non dipende mai dal modo in cui chiami la funzione, 
!perché viene passato come argomento.

È fisso e prevedibile.

✔ Perché this è dinamico in JavaScript

In JavaScript:

this non è un parametro.

Il suo valore viene deciso al momento della chiamata.

Può cambiare facilmente a seconda di come la funzione viene invocata.

Esempio identico:

const obj = {
  f() {
    console.log(this);
  }
};


Se fai:

obj.f();  // this = obj   (OK)


JavaScript decide dinamicamente:

“Qual è l’oggetto prima del punto?”
→ è obj, quindi this = obj.

❗ MA se perdi il contesto:
const ref = obj.f;
ref();   // this = undefined (in strict mode)


!Qui this non è più obj.
Dipende totalmente da come la funzione viene chiamata.

Questo in Python non può accadere, perché self viene passato esplicitamente.

Perché this perde il contesto quando fai:
const ref = obj.f;
ref();   // this = undefined (in strict mode)

1. Quando scrivi obj.f, NON stai chiamando la funzione.

!Stai solo estraendo il valore della proprietà f, che è una funzione.

→ È come se dicessi a JS:
?“Dammi la funzione, ma non dirmi qual è l’oggetto proprietario.”

Quindi:

const ref = obj.f;


fa semplicemente:

ref = function f() { ... }


A questo punto la funzione non è più legata all’oggetto obj.
È solo una funzione "libera".

✔ 2. Quando chiami:
ref();


JavaScript deve decidere che valore dare a this.
La regola è:

!Se una funzione è chiamata senza un oggetto prima del punto, this = undefined (in strict mode).

Qui infatti non c'è nessun punto:

Non c’è obj.f()

Non c’è user.run()

Non c’è car.start()

C’è solo:

ref();


Quindi JS valuta:

“La funzione non è stata chiamata come metodo di un oggetto.
Allora this deve essere undefined.”

✔ Contesto chiarito

Non è una questione di “non sapere se puntare a ref o a obj”.

È più preciso dire:

!La funzione non è più collegata ad alcun oggetto → viene eseguita come funzione normale → this è undefined.
✔ Un esempio visivo
1. Metodo con contesto:
obj.f();   // this = obj

2. Funzione estratta (perdita del contesto):
const ref = obj.f;
ref();     // this = undefined

3. Ricontesto possibile:
ref.call(obj);  // this = obj

✔ Frase finale (perfetta per ricordare)

In JavaScript, una funzione “ricorda” il proprio corpo, 
non l’oggetto da cui è stata presa.
Il valore di this dipende sempre da come viene chiamata, non da dove era definita.
*/
// Definisco oggetto robot
const robot = {
  model : '1E78V2',
  energyLevel : 100,
  // Metodo che stampa le informazioni dell'oggetto
  provideInfo(){
    // Uso this per accedere ai valori di model e energyLevel
    // Se usassi robot.model funziona ma è sbalgiato perché: 
      /* sto referenziando direttamente la variabile globale robot, cioè l'oggetto stesso. 
        Quindi JS: 
        !trova la variabile robot
        !accede a .model
        !stampa il valore
        Ma se un domani rinomino l'oggetto, o lo copio o estraggo il metodo provideInfo()
        this.model → funziona (se il contesto è corretto)

        robot.model → fallisce, 
          perché il metodo sta cercando l’oggetto “robot”, 
          che non è più quello che lo ha chiamato.

        Quindi il metodo diventerebbe “legato” alla variabile robot e non più riutilizzabile.*/
    return `I am ${this.model} and my current energy level is ${this.energyLevel}`
  }
};

console.log(robot.provideInfo());


/* 
====================================
Arrow function e this 
====================================
Nel precedente esercizio abbiamo visto che, per un metodo, 
l’oggetto che effettua la chiamata è l’oggetto a cui il metodo appartiene. 
Se utilizziamo la keyword this all’interno di un metodo, 
allora il valore di this corrisponde all’oggetto chiamante.
Tuttavia, 
la situazione si complica quando iniziamo a usare le arrow functions per definire i metodi.

Osserviamo il seguente esempio:

const goat = {
  dietType: 'herbivore',
  makeSound() {
    console.log('baaa');
  },
  diet: () => {
    console.log(this.dietType);
  }
};

goat.diet(); // Prints undefined


Nel commento si osserva che goat.diet() stampa undefined.
Cosa è accaduto?
Il metodo .diet() è stato definito tramite arrow function.

Le arrow functions effettuano un binding lessicale di this:
  !cioè associano alla funzione un valore di this già esistente che non è l’oggetto chiamante.
Nel frammento di codice precedente, 
il valore di this è l’oggetto globale (o comunque un oggetto nello scope globale), 
che non possiede alcuna proprietà dietType. 
Di conseguenza viene restituito undefined.

Per approfondire, è possibile consultare la documentazione MDN sulle arrow functions e sull’oggetto globale.

Punto fondamentale da ricordare

!Evitare l’uso delle arrow functions quando il metodo deve utilizzare this.
!Nei metodi, utilizzare sempre la sintassi tradizionale delle funzioni.

*/



/* 
=======================
Privacy
======================
L’accesso e l’aggiornamento delle proprietà è un aspetto fondamentale quando si lavora con gli oggetti. 
Tuttavia, esistono casi in cui non vogliamo che altro codice possa accedere o modificare liberamente le proprietà di un oggetto.
Quando si parla di privacy negli oggetti:
  !ci si riferisce all’idea che solo alcune proprietà dovrebbero poter essere modificate o cambiare valore.

Alcuni linguaggi dispongono di meccanismi di privacy integrati negli oggetti, 
mentre JavaScript non offre una protezione nativa di questo tipo.
Per ovviare a ciò, 
gli sviluppatori JavaScript utilizzano delle convenzioni di naming per indicare agli altri programmatori come un attributo dovrebbe essere trattato.
Una convenzione comune consiste nel far precedere il nome di una proprietà da un underscore (_):
  !per segnalare che tale proprietà non dovrebbe essere modificata direttamente.

Esempio:

const bankAccount = {
  _amount: 1000
}


In questo esempio, la proprietà _amount non dovrebbe essere manipolata direttamente.

Tuttavia, è comunque possibile riassegnarla:

bankAccount._amount = 1000000;


Nelle lezioni successive verranno introdotti i getter e i setter:
  !cioè metodi utilizzati per rispettare l’intenzione delle proprietà che iniziano con _.
I getter consentono di restituire il valore di proprietà interne, 
mentre i setter permettono di riassegnare i valori in modo controllato e sicuro.

Per il momento, esamineremo cosa accade quando modifichiamo proprietà che non hanno né getter né setter.

*/

const robot2 = {
  _energyLevel: 100,
  recharge(){
    this._energyLevel += 30;
    console.log(`Recharged! Energy is currently at ${this._energyLevel}%.`)
  }
};
// Assegno un nuovo valore alla proprietà energyLevel
robot2._energyLevel = 'high'; 

robot2.recharge();


/* 
=======================
I Getter
=======================

Getter

!I getter sono metodi che recuperano e restituiscono le proprietà interne di un oggetto. 
Tuttavia, possono fare molto più che restituire semplicemente un valore!
Osserviamo un esempio di metodo getter:

const person = {
  _firstName: 'John',
  _lastName: 'Doe',
  get fullName() {
    if (this._firstName && this._lastName){
      return `${this._firstName} ${this._lastName}`;
    } else {
      return 'Missing a first name or a last name.';
    }
  }
}

/ Chiamata al getter:
person.fullName; // 'John Doe'


Nel metodo getter sopra riportato:

Si utilizza la parola chiave get, 
seguita dal nome del metodo e dal corpo della funzione.

È presente una struttura if…else per verificare che _firstName e _lastName esistano (ovvero che siano truthy), restituendo valori diversi a seconda del caso.

Per accedere alle proprietà interne dell’oggetto chiamante si usa this.
Nel getter fullName accediamo infatti sia a this._firstName sia a this._lastName.

Nell’ultima riga, fullName viene richiamato senza parentesi: i getter, infatti, si richiamano come se fossero proprietà, non funzioni.

Vantaggi dei getter

L’uso dei getter offre vari benefici:

  !- Possono eseguire logica aggiuntiva al momento dell’accesso al valore.

  !- Possono restituire valori diversi tramite condizioni.

  !- Consentono di accedere facilmente alle proprietà interne tramite this.

  !- Rendono il codice più chiaro e intuitivo per altri sviluppatori.

Nota importante sui nomi

Quando si utilizzano getter (e setter), il nome della proprietà non può coincidere con quello del metodo getter/setter.
In caso contrario, la chiamata del metodo provocherebbe un errore di stack infinito.
Una soluzione comune è prefissare le proprietà interne con un underscore—come in _firstName—per distinguerle dal nome del getter (fullName).
*/

const robot3 = {
  _model: '1E78V2',
  _energyLevel: 100,
  get energyLevel(){
    if (typeof(this._energyLevel === 'number')){
      return 'My current energy level is ' + this._energyLevel 
    }else{
      return 'System malfunction: cannot retrieve energy level'
    }
  }
};
console.log(robot.energyLevel);


/* 
=================
I setters
=================
Insieme ai metodi getter, 
!possiamo creare anche metodi setter, che riassegnano i valori delle proprietà già esistenti all’interno di un oggetto.
Vediamo un esempio di metodo setter:

const person = {
  _age: 37,
  set age(newAge){
    if (typeof newAge === 'number'){
      this._age = newAge;
    } else {
      console.log('You must assign a number to age');
    }
  }
};


Nel codice precedente notiamo che:

!Possiamo effettuare un controllo sul valore che si vuole assegnare a this._age.

!Usando il setter, solo valori di tipo number verranno realmente assegnati a this._age.

L’oggetto produce risultati diversi in base al tipo di valore utilizzato per la riassegnazione.

Per utilizzare il metodo setter:

person.age = 40;
console.log(person._age); // Stampa: 40

person.age = '40'; 
/ Stampa: You must assign a number to age


I metodi setter, come age, non si invocano con le parentesi.
Sintatticamente, sembrano una normale riassegnazione di una proprietà.

Proprio come i getter, anche i setter hanno vari vantaggi: 
  !- permettono di controllare gli input, 
  !- eseguire azioni sulle proprietà 
  !- rendere più chiara l’intenzione d’uso dell’oggetto.
Tuttavia, anche con un setter definito, 
è comunque possibile modificare direttamente le proprietà interne. 
Nel nostro esempio, possiamo ancora modificare _age direttamente:

person._age = 'forty-five';
console.log(person._age); // Stampa: forty-five

*/


const robot4 = {
  _model: '1E78V2',
  _energyLevel: 100,
  _numOfSensors: 15,
  get numOfSensors(){
    if(typeof this._numOfSensors === 'number'){
      return this._numOfSensors;
    } else {
      return 'Sensors are currently down.'
    }
  },
  set numOfSensors(num){
    if (typeof num === 'number' && num>=0){
      this._numOfSensors = num; 
    }else{console.log('Pass in a number that is greater than or equal to 0')}
  }
};

robot4.numOfSensors = 100; 
console.log(robot4.numOfSensors);


/* 
====================================
Factory Functions(Funzioni Fabbrica)
====================================
Finora abbiamo creato gli oggetti singolarmente, 
ma ci sono casi in cui vogliamo generare rapidamente molte istanze dello stesso tipo di oggetto.
Ed è qui che entrano in gioco le factory functions.

Proprio come una fabbrica reale produce rapidamente molte copie di un prodotto su larga scala, 
una factory function è:
  !una funzione che restituisce un oggetto e può essere riutilizzata per creare più istanze di oggetti.
?Le factory function possono anche avere parametri, permettendoci di personalizzare l’oggetto restituito.

Supponiamo di voler creare oggetti che rappresentino dei mostri in JavaScript.
Esistono molti tipi di mostri e potremmo crearli uno a uno, ma possiamo anche usare una factory function per semplificarci la vita.
Per creare molteplici oggetti mostro, possiamo definire una factory function con dei parametri:

const monsterFactory = (name, age, energySource, catchPhrase) => {
  return { 
    name: name,
    age: age, 
    energySource: energySource,
    scare() {
      console.log(catchPhrase);
    } 
  }
};


Nell’esempio precedente, 
la funzione monsterFactory prende quattro parametri 
e restituisce un oggetto con le proprietà name, age, energySource e il metodo scare().

Per creare un oggetto specifico, come un fantasma, 
possiamo chiamare monsterFactory con gli argomenti necessari e assegnare il risultato a una variabile:

const ghost = monsterFactory('Ghouly', 251, 'ectoplasm', 'BOO!');
ghost.scare(); // Stampa: 'BOO!'


Ora abbiamo un oggetto ghost come risultato della chiamata a monsterFactory() con gli argomenti necessari.
Con monsterFactory a disposizione, non dobbiamo più creare manualmente un oggetto letterale ogni volta che vogliamo un nuovo mostro: 
  !basta invocare la funzione con i parametri desiderati per generare automaticamente un nuovo mostro.


*/

// Creo una factory dell'oggetto robot
// prende in input due parametri e ritorna un oggetto
const robotFactory = (model, mobile)=>{
  return{
    model: model,
    mobile : mobile, 
    beep(){
      console.log('Beep Boop');
    }
  }
};

// Dichiaro una variabile a cui assegno la chiamata di robotFactory()
// Come argomenti della chiamata metto la stringa "P-500" e il booleano true
const tinCan = robotFactory("P-500", true); 

// Invoco il metodo .beep su tincan
tinCan.beep(); // Output: Beep Boop

/* 
======================================================
Property value shorthand 
(Sintassi abbreviata per l’assegnazione di proprietà)
=====================================================

ES6 ha introdotto nuove scorciatoie per assegnare proprietà alle variabili, 
note come destructuring.

Nell’esercizio precedente abbiamo creato una factory function per generare degli oggetti.
Per ogni proprietà eravamo costretti ad assegnare una coppia chiave–valore, 
anche quando il nome della chiave era identico al nome del parametro.
Ecco un estratto della funzione vista in precedenza:

const monsterFactory = (name, age) => {
  return { 
    name: name,
    age: age
  }
};


Immagina di dover aggiungere molte altre proprietà: 
il processo diventerebbe rapidamente noioso e ripetitivo.

Per semplificare, possiamo usare una tecnica di destructuring chiamata 
property value shorthand (sintassi abbreviata per il valore della proprietà).
Possiamo usarla quando la chiave e la variabile da assegnare hanno lo stesso nome.

Il seguente esempio funziona esattamente come quello precedente:

const monsterFactory = (name, age) => {
  return { 
    name,
    age 
  }
};


Osserva che non dobbiamo più ripetere name: name o age: age.
La sintassi abbreviata ci permette di essere più concisi, 
mantenendo lo stesso comportamento del codice originale.
Quindi la property value shorthand: 
  !- Si applica solo quando il nome della variabile è identico al nome della chiave dell’oggetto.


In quel caso si può omettere la parte chiave: valore.
Esempio:

const nome = "Marco";
const eta = 25;

// senza shorthand
const persona = {
  nome: nome,
  eta: eta
};

// con shorthand
const persona = {
  nome,
  eta
};


Qui non c’è destrutturazione: è solo un'abbreviazione.

La destrutturazione è un’altra cosa

La destrutturazione è un modo per “estrarre” valori da oggetti o array:

const persona = { nome: "Marco", eta: 25 };

const { nome, eta } = persona;


Questa operazione non crea un oggetto, ma estrae variabili da un oggetto esistente.

✔️ Possono però essere usati insieme

Esempio:

const { nome, eta } = persona;

const dati = { nome, eta }; // <- shorthand


Qui la destrutturazione serve a ottenere variabili locali,
mentre lo shorthand serve a ricreare un oggetto usando quelle variabili.

!Destrutturazione: estrae valori da un oggetto.

!Shorthand: crea un oggetto usando variabili che hanno lo stesso nome delle chiavi.
*/

// Facciomo il refactoring di questa fabbrica di oggetti usando il property value shorthand
const autoFactory = (model, type, targa) =>{
  return{
    // model: model,
    // type: type,
    // targa: targa,
    // Siccome i nomi delle chavi coincidono con i nomi dei valori uso il property value shorthand
    model, 
    type, 
    targa,
    clacson(){console.log("Beep Beep")}
  }
}; 

const auto = autoFactory("Fiat Panda 4*4", "Car", "AB2345YUPZX")
console.log(auto)
console.log(auto.model);
console.log(auto.type);
console.log(auto.targa);
auto.clacson();



/* 
===============================================================
Assegnazione tramite Destructuring (Destructured Assignment)
===============================================================

Spesso desideriamo estrarre coppie chiave-valore dagli oggetti e salvarle come variabili.
Ad esempio, consideriamo il seguente oggetto:

const vampire = {
  name: 'Dracula',
  residence: 'Transylvania',
  preferences: {
    day: 'stay inside',
    night: 'satisfy appetite'
  }
};


Se volessimo estrarre la proprietà residence come variabile, 
potremmo utilizzare il codice seguente:

const residence = vampire.residence; 
console.log(residence); // Stampa 'Transylvania'


Tuttavia, possiamo anche sfruttare una tecnica di destructuring, 
chiamata destructured assignment, per risparmiarci alcuni caratteri.
Con questa tecnica:
  !creiamo una variabile con lo stesso nome di una chiave dell’oggetto, racchiusa tra parentesi graffe { }, e la assegniamo all’oggetto. 
  Osservi l'esempio:

const { residence } = vampire;
console.log(residence); // Stampa 'Transylvania'


Si riconsiderino le proprietà dell'oggetto vampire nel primo esempio.
Nel codice sopra, 
dichiariamo una nuova variabile residence che estrae il valore della proprietà residence dell’oggetto vampire.
Quando stampiamo il valore di residence, viene visualizzato 'Transylvania'.

Possiamo utilizzare la destructured assignment 
anche per estrarre proprietà annidate all'interno dell’oggetto:

const { day } = vampire.preferences; 
console.log(day); // Stampa 'stay inside'

*/

const robot5 = {
  model: '1E78V2',
  energyLevel: 100,
  functionality: {
    beep() {
      console.log('Beep Boop');
    },
    fireLaser() {
      console.log('Pew Pew');
    },
  }
}
// Uso l'assegnazione tramite destrutturazione per creare una variabile chiamata functionality che estrae le funzionalità del robot5
const {functionality} = robot5; 
functionality.beep();


/* 
========================================================
Metodi Integrati degli Oggetti (Built-in Object Methods)
========================================================
Negli esercizi precedenti abbiamo creato istanze di oggetti che possiedono i propri metodi. Tuttavia, possiamo anche sfruttare i metodi integrati messi a disposizione da JavaScript per gli oggetti!

Ad esempio, abbiamo a disposizione metodi di istanza come:

.hasOwnProperty()

.valueOf()

Esistono inoltre metodi utili della classe Object, come:

Object.assign()

Object.entries()

Object.keys()

Per un elenco completo, si può consultare la documentazione MDN relativa ai metodi degli oggetti.

Iniziamo a familiarizzare con alcuni di questi metodi e con la loro documentazione.

Nota: Durante questo esercizio potrebbero comparire degli errori, ma verranno risolti entro la fine dell’attività.
*/

const robot6 = {
	model: 'SAL-1000',
  mobile: true,
  sentient: false,
  armor: 'Steel-plated',
  energyLevel: 75
};

// Il Object.keys()metodo statico restituisce una matrice di nomi di proprietà enumerabili di un determinato oggetto
const robotKeys = Object.keys(robot6);

console.log(robotKeys);

// Anche questo metodo ritorna un array di nomi di proprietà enumerate con la loro chiave stringa
const robotEntries = Object.entries(robot6)

console.log(robotEntries);

// Declare newRobot below this line:
// const newRobot = Object.assign(robot6)

const newRobot = Object.assign({laserBlaster: true, voiceRecognition: true}, robot);
console.log(newRobot);