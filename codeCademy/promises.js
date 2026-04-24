/* 
===============
Introduzione
==============
Nello sviluppo web, 
la programmazione asincrona è notoriamente uno degli argomenti più complessi.

Un’operazione asincrona è un’operazione che permette al computer di “andare avanti” con altri compiti mentre l’operazione stessa è in corso. 
La programmazione asincrona significa che operazioni che richiedono molto tempo non devono bloccare tutto il resto del programma.

Ci sono moltissimi esempi di asincronia nella vita quotidiana. 
Ad esempio, pulire casa può includere operazioni asincrone 
come la lavastoviglie che lava i piatti o la lavatrice che lava i vestiti. 
Mentre aspettiamo che queste operazioni vengano completate, siamo liberi di fare altri lavori.

Allo stesso modo, 
nello sviluppo web si utilizzano operazioni asincrone. 
Operazioni come fare una richiesta di rete o interrogare un database possono richiedere tempo, 
ma JavaScript ci permette di eseguire altri compiti mentre attendiamo il loro completamento.

Questa lezione ti insegnerà come il JavaScript moderno gestisce l’asincronia usando l’oggetto Promise, introdotto con ES6. Iniziamo!

====================
Cos è una Promise?
===================
!Le Promise sono oggetti che rappresentano l’esito futuro di un’operazione asincrona. 
Un oggetto Promise può trovarsi in uno dei tre stati seguenti:

1. **Pending (In sospeso):** 
    !stato iniziale — l’operazione non è ancora completata.

2. **Fulfilled (Risolta):** 
    !l’operazione è stata completata con successo e la promise ora ha un valore risolto. 
    Ad esempio, la promise di una richiesta potrebbe risolversi con un oggetto JSON come valore.

3. **Rejected (Rifiutata):** 
    !l’operazione è fallita e la promise contiene un motivo per il fallimento. Questo motivo è generalmente un oggetto Error.


>Si dice che una promise sia settled (risolta o rifiutata) 
quando non è più in stato pending — quindi è stata fulfilled o rejected.

Possiamo pensare a una lavastoviglie come a una promise con questi stati:

- Pending: 
    la lavastoviglie sta funzionando ma il ciclo di lavaggio non è ancora terminato.

- Fulfilled: 
    la lavastoviglie ha completato il ciclo e i piatti sono puliti.

- Rejected: 
    la lavastoviglie ha incontrato un problema (ad esempio non ha ricevuto il detersivo) e i piatti non sono puliti.

Se la nostra promise della lavastoviglie è fulfilled:
    potremo svolgere operazioni correlate, 
    come scaricare i piatti puliti. 
Se è rejected:
    possiamo prendere azioni alternative, 
    come riavviare il ciclo con il detersivo o lavare i piatti a mano.

Tutte le promise alla fine si settleranno, permettendoci di scrivere la logica per gestire sia i casi in cui la promise è fulfilled sia quelli in cui è rejected.


==========================
Creare un oggetto Promise
==========================
Creiamo una promise! 
Per creare un nuovo oggetto Promise, 
utilizziamo la parola chiave new e il metodo costruttore Promise:

const executorFunction = (resolve, reject) => { };
const myFirstPromise = new Promise(executorFunction);


!Il costruttore Promise prende come parametro una funzione chiamata executor function, 
!che viene eseguita automaticamente quando il costruttore viene chiamato. 
!La executor function in genere avvia un’operazione asincrona e determina come la promise dovrebbe risolversi.

La executor function ha 2 parametri funzione,solitamente chiamati
    1. resolve() 
    2. reject(). 
Queste funzioni non sono definite dal programmatore: 
    !quando il costruttore Promise viene eseguito, JavaScript fornisce automaticamente le proprie funzioni resolve() e reject() alla executor function.

resolve: è una funzione con un argomento. 
    !Se viene invocata, resolve() cambia lo stato della promise da pending a fulfilled, 
    !e il valore risolto della promise sarà l’argomento passato a resolve().

reject: 
    !è una funzione che prende un motivo o un errore come argomento. 
    !Se invocata, reject() cambia lo stato della promise da pending a rejected, e il motivo del rifiuto sarà l’argomento passato a reject().

Esempio di executor function all’interno di un costruttore Promise:

const executorFunction = (resolve, reject) => {
    if (someCondition) {
        resolve('I resolved!');
    } else {
        reject('I rejected!'); 
    }
}
const myFirstPromise = new Promise(executorFunction);


Spiegazione del codice:

- Dichiarazione della variabile myFirstPromise.

- myFirstPromise viene creato usando new Promise(), il costruttore della Promise.

- executorFunction() viene passata al costruttore e riceve due parametri funzione: 
    1. resolve 
    2. reject.

Se someCondition è vera, viene invocato resolve('I resolved!').

Altrimenti, viene invocato reject('I rejected!').

In questo esempio, myFirstPromise si risolve o si rifiuta in base a una semplice condizione. 
Nella pratica, le promise si risolvono o rifiutano in base ai risultati di operazioni asincrone, come una richiesta a un database che può restituire dati (fulfilled) o un errore (rejected). 
In questo esercizio, useremo promise che si risolvono in modo sincrono per comprendere meglio il loro funzionamento.
*/
const inventory = {
  sunglasses: 1900,
  pants: 1088,
  bags: 1344
};


const myExecutor = (resolve, reject) =>{
    if (inventory.sunglasses >0){
    resolve('Sunglasses order processed.')
    

    }else{
        reject('That item is sold out.')
    }
}

function orderSunglasses(){
    return new Promise(myExecutor)
}; 

const orderPromise = orderSunglasses();
console.log(orderPromise);


/* 
===================================
La funzione `setTimeout()` in Node
===================================
Sapere come costruire una Promise è utile, 
ma nella maggior parte dei casi sarà più importante sapere come consumare le Promise, 
cioè come usarle. 
?Infatti, di solito non creiamo manualmente nuove Promise, 
?ma dobbiamo gestire Promise restituite da operazioni asincrone. 
!Queste Promise iniziano nello stato pending, 
!ma alla fine si risolvono (fulfilled) o vengono rigettate (rejected).

Nei prossimi esempi simuleremo questo comportamento tramite funzioni che 
restituiscono Promise che si risolvono dopo un certo intervallo di tempo. 
Per farlo, useremo setTimeout().

`setTimeout()`
?setTimeout() è un’API di Node (e anche dei browser) che: 
    !utilizza funzioni callback per programmare l’esecuzione di un’operazione dopo un ritardo. 
    Accetta due parametri:

        1. una funzione callback,

        2. un ritardo in millisecondi.

Esempio:
```js
const delayedHello = () => {
    console.log('Hi! This is an asynchronous greeting!');
};

setTimeout(delayedHello, 2000);
```

?Qui richiamiamo setTimeout() con la funzione delayedHello e un ritardo di 2000 ms.
!Dopo almeno 2 secondi, delayedHello() verrà eseguita.

#### Perché “almeno” due secondi?

Perché l’operazione è asincrona: 
    !il resto del programma continua a essere eseguito.
JavaScript utilizza un meccanismo chiamato event loop.

Il funzionamento è il seguente:

!- dopo due secondi, la callback delayedHello() viene inserita nella coda dei task;

!- prima che venga eseguita, devono terminare:

    !- tutto il codice sincrono in esecuzione,

    !- eventuali altre operazioni già presenti nella coda.

Per questo motivo la callback potrebbe essere eseguita dopo più di due secondi.

#### Creare Promise asincrone usando setTimeout()

Ecco come sfrutteremo setTimeout() 
per simulare operazioni asincrone che restituiscono Promise:

const returnPromiseFunction = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => { 
      resolve('I resolved!') 
    }, 1000);
  });
};

const prom = returnPromiseFunction();


Spiegazione:

- returnPromiseFunction() restituisce una nuova Promise.

- All’interno del costruttore Promise, usiamo:
    setTimeout() per chiamare resolve() dopo 1 secondo.

La variabile prom contiene quindi una Promise che inizialmente è nello stato pending.

Questo comportamento è analogo a quello delle Promise reali 
prodotte da richieste HTTP, accessi a database, operazioni su file, ecc.
*/

// Stampo in console questo messaggio 
console.log("This is the first line of code in app.js.");
// Dichiaro callback function che stampa in console una stringa 
const usingSTO = ()=>{
    console.log("This line of code will log to the console last.");
}

// Richiamo setTimeout che a sua volta invoca la callback usingSTO e la viene inserita nella coda dei task dopo 3 secondi
setTimeout(usingSTO, 3000); 

console.log("This is the last line of code in app.js.");


/* 
==============================
Consumare le promise
==============================

Lo stato iniziale di una Promise asincrona è pending, 
ma abbiamo la garanzia che prima o poi si stabilirà (settle), 
cioè diventerà fulfilled oppure rejected.
Come possiamo dire al computer cosa deve accadere quando la Promise si stabilizza?

Gli oggetti Promise possiedono un metodo fondamentale: .then().
Questo metodo ci permette di dire:

“Ho una Promise; quando si risolve, allora voglio che accada questa cosa…”

#### Esempio con la lavastoviglie
Pensiamo alla Promise come a una lavastoviglie:

- Se la Promise viene rigettata, 
significa che le stoviglie sono ancora sporche → aggiungiamo il detersivo e la facciamo ripartire.

- Se la Promise viene risolta, 
significa che le stoviglie sono pulite → le mettiamo via.

#### .then() è una Higher-Order Function
!.then() accetta due funzioni callback, chiamate handler, ovvero:

1. onFulfilled: l'handler per il successo

    viene eseguito se la Promise si risolve con successo;

    riceve come argomento il valore risolto.

2. onRejected: l'handler per il fallimento

    viene eseguito se la Promise fallisce;

    riceve come argomento il motivo dell’errore.

```js
promise.then(
    (value) =>  // gestisce il successo  ,
    (error) =>  // gestisce il fallimento 
);

``` 
Possiamo chiamare .then() con:

!- solo l’handler per il successo,

!- solo l’handler per il fallimento,

!- entrambi,

!- oppure nessuno.

?Se un handler non è specificato, .then() non genera errori:
?semplicemente restituisce una nuova Promise con lo stesso esito della Promise originale.



#### .then() restituisce sempre una Promise
Questa caratteristica è cruciale: 
!ogni chiamata a .then() produce una nuova Promise.
Più avanti vedremo perché questo è importante, soprattutto per il chaining e la gestione delle operazioni asincrone in sequenza.



===============================================
Funzioni di Callback per Successo e Fallimento
===============================================
Per gestire una promise andata a buon fine (ovvero una promise che viene risolta), utilizziamo il metodo .then() sulla promise, 
passando una funzione di callback che gestisce il successo:

const prom = new Promise((resolve, reject) => {
    resolve('Yay!');
});

const handleSuccess = (resolvedValue) => {
    console.log(resolvedValue);
};

prom.then(handleSuccess); // Stampa: 'Yay!'


Vediamo nel dettaglio cosa accade nel codice:

- prom è una promise che verrà risolta con il valore 'Yay!'.

Definiamo la funzione handleSuccess(), che stampa l’argomento che riceve.

Richiamiamo il metodo .then() su prom, passando handleSuccess come parametro.

Poiché prom viene risolta, handleSuccess() viene eseguita con il valore 'Yay!', 
    che quindi viene stampato nella console.

Nella pratica, quando consumiamo una promise non sappiamo se questa verrà risolta 
o rifiutata. Per questo motivo dobbiamo prevedere la logica per entrambi i casi.
Possiamo passare sia un callback di successo sia uno di fallimento a .then():

let prom = new Promise((resolve, reject) => {
  let num = Math.random();
  if (num < .5 ){
    resolve('Yay!');
  } else {
    reject('Ohhh noooo!');
  }
});

const handleSuccess = (resolvedValue) => {
  console.log(resolvedValue);
};

const handleFailure = (rejectionReason) => {
  console.log(rejectionReason);
};

prom.then(handleSuccess, handleFailure);


Vediamo nel dettaglio cosa succede:

prom è una promise che, in modo casuale, 
    può essere risolta con 'Yay!' oppure rifiutata con 'Ohhh noooo!'.

Passiamo due funzioni di gestione a .then():

    - la prima verrà invocata con 'Yay!' se la promise viene risolta;

    - la seconda verrà invocata con 'Ohhh noooo!' se la promise viene rifiutata.


[!NOTE] **Nota:**
>
>Il callback di successo è talvolta chiamato success handler function o onFulfilled.
>
>Il callback di fallimento è chiamato failure handler function o onRejected.
*/


// Importo naming import la funzione checkInventory dal file library,js
// import { checkInventory } from "./fileAggiuntivi/library.js"; 
// Order è una variabile di array annidati 
// const order = [['sunglasses', 1], ['bags', 2]]; 

// Dichiaro una funzione handler che prende un solo parametro in input
// Questa funzione gestira lo stato fullfilled della promise
// const handleSuccess = (resolvedValue) =>{
//     console.log(resolvedValue);
// }

// Dichiaro una funzione handler che gestira lo stato reject della promise
// const handleFailure = (rejectionReason)=>{
//     console.log(rejectionReason); 
// }

// Invoco la funzione checkinventory() tramite la variabile order passata come argomento
// dopodichè concateno la chiamata al metodo .then() della Promise e gli passo come argomento i due handler
// checkInventory(order).then(handleSuccess, handleFailure); 




/* 
=================================
Usare catch() con le Promise
=================================
Un modo per scrivere codice più pulito consiste nel seguire un principio chiamato separation of concerns (separazione delle responsabilità). 
La separazione delle responsabilità significa:
    !organizzare il codice in sezioni distinte, 
    !ognuna delle quali gestisce un compito specifico. 
Questo approccio consente di navigare rapidamente all’interno del codice 
e sapere dove intervenire quando qualcosa non funziona correttamente.

Ricorda:
?.then():
    !restituirà una nuova Promise con lo stesso valore finale (risolto o rifiutato)
    !della promise sulla quale è stato invocato, 
    !se non viene fornito un handler appropriato.
Questa caratteristica ci permette di separare la logica dei casi fulfilled da quella dei casi rejected.
Invece di passare entrambi gli handler allo stesso .then(), 
possiamo concatenare un secondo .then() per la gestione del fallimento, 
mantenendo il primo .then() dedicato al successo. 
In questo modo, entrambi i casi verranno gestiti correttamente.

prom
 .then((resolvedValue) => {
   console.log(resolvedValue);
 })
 .then(null, (rejectionReason) => {
   console.log(rejectionReason);
 });


Dato che JavaScript non impone vincoli di spaziatura, 
è prassi comune formattare ogni parte della catena su una nuova riga, 
così da rendere il codice più leggibile.
Per ottenere una leggibilità ancora migliore, 
?possiamo utilizzare un’altra funzione delle promise: .catch().

!Il metodo .catch() accetta un solo argomento, onRejected. 
!Nel caso in cui la promise venga rifiutata, 
!questo handler di fallimento verrà invocato con la motivazione del rifiuto.
?L’uso di .catch() produce lo stesso risultato dell’utilizzo di .then() con il solo handler del fallimento.

Ecco un esempio che utilizza .catch():

prom
 .then((resolvedValue) => {
   console.log(resolvedValue);
 })
 .catch((rejectionReason) => {
   console.log(rejectionReason);
 });


Vediamo cosa accade nel frammento di codice:

- prom è una promise che, in modo casuale, si risolve con 'Yay!' 
    oppure viene rifiutata con 'Ohhh noooo!'.

!- Passiamo un handler di successo a .then() e un handler di fallimento a .catch().

?Se la promise si risolve,
    !verrà invocato l’handler di successo di .then() con 'Yay!'.

?Se la promise viene rifiutata, 
    !.then() restituirà una promise con la stessa motivazione di rifiuto dell’originale, 
    !e l’handler di .catch() verrà invocato con tale motivo.



Scenario: la promise si rifiuta (reject)

Supponiamo questo codice:

prom
 .then((resolvedValue) => {
   console.log("SUCCESS:", resolvedValue);
 })
 .catch((rejectionReason) => {
   console.log("ERROR:", rejectionReason);
 });


E supponiamo che prom faccia:

reject("Ohhh noooo!");

📌 Cosa succede davvero
!1. Il .then() non riceve alcun valore (perché la promise è rifiutata)

!L’handler del successo non viene eseguito.

Il .then() però restituisce comunque una nuova promise.

Questa nuova promise ha lo stesso motivo di rifiuto dell’originale: "Ohhh noooo!".

In altre parole:

prom (rejected: "Ohhh noooo!")
↓
.then() → crea una nuova promise rejected: "Ohhh noooo!"

2. La promise rifiutata arriva a .catch()

.catch() riceve lo stesso motivo di rifiuto

Quindi .catch() stampa:

ERROR: Ohhh noooo!

✅ Quindi l’output finale sarà:
ERROR: Ohhh noooo!


E basta.
Il codice dentro .then() non si esegue.

💡 Perché si dice “.then() restituisce una promise con lo stesso rifiuto”?

Perché .then() non “sparisce”.
Ritorna sempre una nuova promise.
Questa nuova promise è:

fulfilled se il primo handler funziona

rejected (con lo stesso errore) se l’originale era rifiutata

Ed è questa promise che .catch() intercetta.

🔁 Schema visivo
prom (rejected)
    |
    v
.then(handlerSuccess)
    - salta handlerSuccess
    - ritorna una nuova promise rejected con stesso errore
    |
    v
.catch(handlerFailure)
    → stampa l’errore

*/

// rifattorizzo il codice di prima 
const {checkInventory} = require('./fileAggiuntivi/library');

// const order = [['sunglasses', 0], ['bags', 2]];

// const handleSuccess = (resolvedValue) => {
//   console.log(resolvedValue);
// };

// const handleFailure = (rejectReason) => {
//   console.log(rejectReason);
// };

// Inanzittutto invoco la funzione checkInventory() con order
// Aggiungo .then() e gli passo handleSuccess
// Aggiungo .catch() per ritornare una promise; e gli passo l'handler handleFaiulure()
// checkInventory(order).then(handleSuccess).catch(handleFailure);

// TODO: Continuare da qui in poi 
/* 
==============================
Concatenazioni di più promise
==============================
Un pattern molto comune nella programmazione asincrona consiste 
nell’avere più operazioni che dipendono l’una dall’altra 
oppure che devono essere eseguite in un determinato ordine.
Per esempio: 
possiamo effettuare una prima richiesta a un database, 
usare i dati ricevuti per fare una seconda richiesta e così via.

Per illustrare questo concetto utilizziamo un esempio domestico: fare il bucato.

Inseriamo i vestiti sporchi nella lavatrice.

Se i vestiti risultano puliti, li passiamo nell’asciugatrice.

Una volta asciutti, possiamo piegarli e riporli.

Questo processo di concatenazione è chiamato composizione (composition).
Le promise sono state progettate proprio per semplificare la composizione!

Esempio di una semplice catena di Promise:
firstPromiseFunction()
.then((firstResolveVal) => {
  return secondPromiseFunction(firstResolveVal);
})
.then((secondResolveVal) => {
  console.log(secondResolveVal);
});

Spiegazione passo per passo:

- Viene invocata la funzione firstPromiseFunction(), che restituisce una promise.

- Viene invocato .then() con una funzione anonima come gestore di successo (success handler).

- All’interno del gestore, restituiamo una nuova promise:
    il risultato dell’invocazione di secondPromiseFunction(firstResolveVal), 
    dove firstResolveVal è il valore risolto dalla prima promise.

A questo punto concatenamo un secondo .then() per gestire la risoluzione della seconda promise.

All’interno di questo secondo .then(), il gestore di successo stamperà il valore risolto dalla seconda promise.

Nota importante

Per far funzionare correttamente l’intera catena, 
era necessario restituire la promise:

return secondPromiseFunction(firstResolveVal);


In questo modo, il valore restituito dal primo .then() è effettivamente la seconda promise, 
invece del valore predefinito (ovvero una nuova promise con lo stesso stato della promise iniziale).
Restituendola esplicitamente, permettiamo alla catena di proseguire correttamente e in ordine.
*/

// Importiamo da concPromise.js in fileAggiuntivi la promise checkedInventory, processPayment e shipOrder
import {checkedInventory, processPayment, shipOrder} from './fileAggiuntivi/concPromise.js'; 
// Questo oggetto rappresenta l'ordine di acquisto o meglio l'array di oggetti nel carello del sito
// La prima coppia di chiave-valore è l'array di items ordinati 
// nella formula: [["nomeItem", quantita]]
const order = {
    items: [['sunglasses', 1], ['bags', 2]],
    // La seconda coppia di chiave-valore è il valore in euro sulla carta regalo
    giftcardBalance: 79.82

}

//! Invoco la funzione checkedInventory() e tramite arrow function prende come parametro l'array resolvedValueArray; è l'array restituito da checkedInventory 
// .then() prende come parametro l'array di ordini e restituisce una promise nello stato fullfilled
checkedInventory(order).then((resolvedValueArray)=>{
    // Il valore ricevuot è [order, total]
    // Tornando alla logica di processPayment: 
    // Siccome hasEnoughMoney è true poichè il valore della chiave giftcardBalancge è maggiore o uguale al costo totale degli ordini acquistati 
    // viene stampata in output la stringa di successo e viene restituito l'array order aggiornato con gli ordini e il numero di tracciamento generato casualmente
    return processPayment(resolvedValueArray);
})
//! In seguito concateno un altra promise che tramite arrow function prende come parametro l'array resolvedValueArray; è l'array restituito da processPayment
// .then() prende come parametro l'array di ordini acquistati e restituisce una promise nello stato fullfilled
.then((resolvedValueArray)=>{
    // Il valore ricevuto è l'array [ order, trackingNumber ]
    // restituisce la promise definita in shipOrder: 
    // siccome nella funzione shipOrder si estrae il secondo elemento dell'array passato come parametro; quindi il numero di tracciamento dell'ordine 
    // ritorna il messaggio dentro la funzione resolve che restituisce anche il numero di tracciamento dell'ordine 
    return shipOrder(resolvedValueArray);

})
// In seguito viene restituita un altra promise 
.then((successMessage)=>{
    // Questo .then() riceve la stringa finale prodotta da shipOrder().
    console.log(successMessage);
})
// qualsiasi errore in qualsiasi promise della chain viene intercettato qui.
.catch((errorMessage)=>{
    console.log(errorMessage);
});



/* 
======================================
Evitare gli errori più comuni
======================================
La composizione delle Promise permette di scrivere codice molto 
più leggibile rispetto alla sintassi dei callback annidati 
che si utilizzava in passato. 
Tuttavia, è comunque facile commettere errori.
In questo esercizio analizzeremo 
due errori molto comuni nella composizione delle Promise.

Errore 1: Annidare le promise invece di concatenarle

returnsFirstPromise()
  .then((firstResolveVal) => {
    return returnsSecondValue(firstResolveVal)
      .then((secondResolveVal) => {
        console.log(secondResolveVal);
      });
  });

Analisi di ciò che accade:

1. Viene invocata returnsFirstPromise(), che restituisce una Promise.

2. Viene chiamato .then() e definito un gestore di successo.

3. All’interno di questo gestore si invoca returnsSecondValue(firstResolveVal), che restituisce una nuova Promise.

4. Si chiama un secondo .then() per gestire la risoluzione della seconda Promise, ma questo avviene all’interno del primo .then(), quindi con un annidamento.

5. All’interno del secondo .then() viene stampato il valore risolto della seconda Promise.

In questo modo, 
la logica di una Promise viene inserita dentro quella di un’altra, 
creando una struttura annidata simile ai vecchi “callback hell”.
Ora immagina cosa succederebbe se dovessi gestire cinque o dieci Promise: 
il codice diventerebbe rapidamente ingestibile.

Errore 2: Dimenticare di restituire la Promise
returnsFirstPromise()
  .then((firstResolveVal) => {
    returnsSecondValue(firstResolveVal);  // Errore: manca il return
  })
  .then((someVal) => {
    console.log(someVal);
  });

Analisi:

1. Viene invocata returnsFirstPromise(), che restituisce una Promise.

2. Viene chiamato .then() con un gestore di successo.

3. All’interno di questo gestore viene creata la seconda Promise (returnsSecondValue(...)), ma non viene restituita.

4. Viene invocato un secondo .then(), che dovrebbe gestire la seconda Promise…
    ma poiché non è stato fatto il return, questo .then() viene eseguito su una Promise 
    che ha lo stesso valore già risolto della Promise iniziale.

L’assenza del return non genera alcun errore, 
quindi questo tipo di bug può essere molto difficile da individuare.
*/

// Difatti se riscrivessimo cosi la catena di promise l'uotput è uguale a prima 
// Ma non rispetta la best practise delle promise 
/* 
1. checkedInventory(order) viene eseguita → stampa i messaggi di disponibilità.
2. Nel suo .then(), viene chiamato direttamente : processPayment(resolvedValueArray)
    e anche senza il return la funzione parte lo stesso 
3. Poi dentro processPayment: 
    - la promise viene creata, 
    - il setTimeout viene avviato
    - viene stampato il messaggio di pagamento avvenuto
4. Quando questa promise viene risolta si chiama shipOrder(resolvedValueArray)
    e anche questa parte 
5. infine shipOrder risolve la promise e viene stampato nell'ultimo then il messaggio finale

Quindi in un primo momento smebrerebbe che tutti funzioni, il problema è che si sta costruendo un flusso di questo tipo: 
checkedInventory → (interno) processPayment → (interno) shipOrder
Che non è lo scopo di una Promise chain dove il flusso deve essere questo: 
checkedInventory → processPayment → shipOrder

Questo può generare errori. 
Se uno dei .then() fallisce o deve essere intercettato da un .catch(): 
- l'errore non risale la catena,
- non si può gestirlo in un unico punto 
- e si ottengono comportamenti inconsistenti 

Quindi, ipotizzando un caso in cui senza il return nel primo .then() lo Promise successiva riceve undefined e genera questo tipo di errore: 
TypeError: Cannot read properties of undefined (reading '0')

In questo caso pero non avviene perché: 
- ogni .then() interna riceve la promise giusta,
- la promise successiva viene creata dentro quella precedente 
*/
// Rifattorizziamo questa promise chain
checkedInventory(order)
    .then((resolvedValueArray) => {
        processPayment(resolvedValueArray)
            .then((resolvedValueArray) => {
                shipOrder(resolvedValueArray)
                    .then((successMessage) => {
                        console.log(successMessage);
                    });
            });
    });

checkedInventory(order)
.then((resolvedValueArray)=>{
    return processPayment(resolvedValueArray); 
})
.then((resolvedValueArray)=>{
    return shipOrder(resolvedValueArray); 
})
.then((successMessage)=>{
    console.log(successMessage);
})
.catch((errorMessage)=>{
    console.log(errorMessage);
});
/* 
Riscirvendo la promise annidata in questo modo e modifcando il valore della proprietà 
giftcardBalance, se tramite node si lancia il prgramma su terminale appare questo errore
"UnhandledPromiseRejection: This error originated either by throwing inside of an async function without a catch block, 
or by rejecting a promise which was not handled with .catch(). 
The promise rejected with the reason "Cannot process order: 
giftcard balance was insufficient." "

Questo perché: 
1. il .catch() intercetta solo shipOrder(): 
    il catch in questo caso appartiene a shipOrder, 
    intercetta solo gli errori generati da shipOrder(), non da:
        checkedInventory()
        processPayment()
    Quindi quando proccessPayment() rifiuta con : "Cannot process order: giftcard balance was insufficient."
non esiste nessun catch() collegato alla sua promise
2. Manca il return → la promise vive fuori dalla chain
    Poiché ho scritto processPayment(resolvedValueArray)
senza il return statement succede che: 
!- la promise di processPayment non viene restituita

!- quindi NON appartiene più alla catena principale

!- quindi nessun .catch() della chain può intercettarla
Il riusltato invevitabile: 
UnhandledPromiseRejection

3. Perché vengono stampati più messaggi?
In console vediamo vari messaggi come : All of the items are in stock. The total cost of the order is 35.97.
ripetuti più volte. 
Questo accade perché: 
- il codice continua a eseguire diversi console.log() presenti dentro checkedInventory()

- poiché le promise annidate non interrompono nulla

- e il flusso procede a prescindere dal rifiuto, dato che manca un return

Quindi il programma non gestisce l’errore, 
ma continua comunque a eseguire le promise interne, 
generando un comportamento confuso.

In conclusione: 
La tua “prova del 9” ha confermato perfettamente questi concetti:

1. Una promise annidata non collegata non è gestita dalla chain principale.

2. Un .catch() intercetta solo le promise collegate tramite return.

3. Mancare un return produce rifiuti non gestiti e comportamenti imprevedibili.

4. Le promise annidate sono funzionanti ma strutturalmente sbagliate, perché disperdono il controllo del flusso.
*/
// order.giftcardBalance = 0.00 
// console.log(order.giftcardBalance)
// checkedInventory(order)
//     .then((resolvedValueArray) =>{
//         processPayment(resolvedValueArray)
//             .then((resolvedValueArray)=>{
//                 shipOrder(resolvedValueArray)
//                     .then((successMessage)=>{console.log(successMessage)})
//                     .catch((errorMessage)=>{console.log(errorMessage)});
//         })
// })




/* 
============================
Usare Promise.all()
============================
Quando la composizione delle promise è fatta correttamente, 
è un ottimo modo per gestire situazioni in cui:

- le operazioni asincrone dipendono l’una dall’altra, oppure

- l’ordine di esecuzione è importante.

Ma cosa succede se dobbiamo gestire più promise e non ci interessa l’ordine?

Usiamo un altro esempio legato alle faccende domestiche: per considerare la casa pulita, dobbiamo:

- asciugare i vestiti,

- svuotare i bidoni della spazzatura,

- far partire la lavastoviglie.

Tutte queste operazioni devono essere completate ma non in un ordine specifico.
Poiché sono tutte operazioni asincrone, possono essere eseguite contemporaneamente.

Per massimizzare l’efficienza, 
?dobbiamo sfruttare la concorrenza, ovvero più operazioni asincrone in parallelo.
!Possiamo farlo usando Promise.all().

Cos’è Promise.all()

?Promise.all():
    !accetta un array di promise come argomento e restituisce una singola promise.

Questa promise finale si risolve in due modi:

✔ Caso 1: tutte le promise si risolvono

!La promise restituita da Promise.all() sarà fulfilled con un array contenente i valori risolti da ogni promise interna.

❌ Caso 2: almeno una promise si rifiuta

!La promise restituita da Promise.all() si rifiuta immediatamente (fail fast),
con il motivo di rifiuto della prima promise che ha fallito.
Esempio di codice 
```js
let myPromises = Promise.all([
    returnsPromOne(),
    returnsPromTwo(),
    returnsPromThree()
]);

myPromises
    .then((arrayOfValues) => {
        console.log(arrayOfValues);
    })
    .catch((rejectionReason) => {
        console.log(rejectionReason);
    });
```
Spiegazione dell’esempio

1. Dichiariamo myPromises, assegnandogli il risultato di Promise.all().

2. Passiamo a Promise.all() un array con tre promise, prodotte dalle funzioni:

    - returnsPromOne()

    - returnsPromTwo()

    - returnsPromThree()

!Usiamo .then() per gestire il caso in cui tutte le promise si risolvono.
Verrà stampato un array con i valori risolti.

!Usiamo .catch() per gestire il caso in cui almeno una promise si rifiuta.
Verrà stampato il motivo del primo rifiuto.

*/
// Importo la funzione checkAvailability dall'omonimo file nella directory fileAggiuntivi
import { checkAvailability } from './fileAggiuntivi/checkAvailability.js';
// Dichiaro funzione che prende come parametro un array di prodotti
const onFulfill = (itemsArray) => {
    // Stampa in console due template literal 
    console.log(`Items checked: ${itemsArray}`);
    console.log(`Every item was available from the distributor. Placing order now.`);
};
// dichiaro funzione che prende come parametro una stringa che rappresetna la ragione di rifiuto 
const onReject = (rejectionReason) => {
    // e la stampa in output
	console.log(rejectionReason);
};

// dichiaro 3 variabili a cui assengno l'invocazione della funzione checkAvailability()
const checkSunglasses = checkAvailability('sunglasses', 'Favorite Supply Co.');
const checkPants = checkAvailability('pants', 'Favorite Supply Co.'); 
const checkBags = checkAvailability('bags', 'Favorite Supply Co.');
// Invoco il promise.all() con un array che contiene queste tre variabili 
// Il Promise.all() mi consente di gestire più promise in parallello e restituisce una singola promise
// QUesto è utile, come in questo caso, quando si hanno più chiamate asincrone e si vuole gestirle in parallelo tra loro ma senza un ordine preciso 
Promise.all([checkSunglasses, checkPants, checkBags])
    .then(onFulfill)
    .catch(onReject);


/* 
Differenze con l'esercizio precedente: 
1. Struttura delle promise: 
Nell’esercizio precedente avevo tre  promise “complesse” (checkedInventory(order)) 
che restituivano rispettivamente un array e un numero casuale 
e poi concatenavo più .then() con return per far scorrere i dati attraverso la catena 
(processPayment, shipOrder). 
Qui ho più promise indipendenti (checkSunglasses, checkPants, checkBags), 
ognuna gestita singolarmente da checkAvailability.

2. estione della logica di successo e fallimento

- Nell’esercizio precedente la logica era “interna”: 
    passavi funzioni callback direttamente nei .then() e .catch() per ciascun step.

    - Qui hai funzioni locali dedicate (onFulfill e onReject) 
    che vengono chiamate da Promise.all(). 
    Quindi non serve scrivere arrow function inline nei .then() o .catch().

3. Parallelismo con Promise.all()

    - Promise.all() consente di eseguire più promise in parallelo e restituire una singola promise che:

        !- Risolve solo se tutte le promise interne si risolvono, 
        !restituendo un array con i valori di ciascuna.

        !- Rifiuta subito se una qualsiasi promise interna viene rifiutata, 
        !restituendo il motivo del primo rifiuto.

    !- Questo elimina la necessità di concatenare .then() e fare return per passare i valori lungo la catena, 
    !perché qui non c’è una dipendenza tra i singoli prodotti: 
    !puoi controllarli tutti contemporaneamente.

4. Sintesi del flusso

    !- checkAvailability contiene la logica della promise (quando risolve o rifiuta).

    !- Le tre variabili (checkSunglasses, checkPants, checkBags) rappresentano le promise individuali.

    !- Promise.all([...]) raccoglie tutte queste promise e gestisce i risultati in parallelo, chiamando direttamente onFulfill se tutte risolvono o onReject se almeno una fallisce.
*/
