/* 
==========================
Introduzione
==========================
Nel contesto dello sviluppo web capita spesso di dover gestire azioni asincrone: 
!operazioni sulle quali possiamo “attendere” mentre il programma prosegue con altri compiti. 
Esempi tipici sono: 
    le richieste a reti, 
    database 
    o ad altri servizi simili.

JavaScript è non-bloccante: 
!invece di interrompere l’esecuzione del codice durante l’attesa, 
!utilizza un event loop che gli consente di eseguire in modo efficiente altre operazioni 
!mentre le azioni asincrone vengono completate.

In origine, 
JavaScript utilizzava funzioni callback per gestire la logica asincrona. 
Tuttavia, le callback possono facilmente generare strutture di codice fortemente annidate, 
difficili da leggere, da correggere e da scalare. 
?Con ES6, JavaScript ha introdotto le promise, che consentono di scrivere codice molto più leggibile.

L’evoluzione continua del linguaggio ha portato 
con ES8 una nuova sintassi per la gestione delle operazioni asincrone: 
    !async...await. 
Questa sintassi permette di scrivere codice asincrono che ricorda da vicino un programma tradizionale sincrono e imperativo.

?La sintassi async...await è una forma di syntactic sugar: 
    !non introduce nuove funzionalità, 
    !ma fornisce una nuova modalità per utilizzare promise e generatori, 
    !già presenti nel linguaggio. 
?Nonostante ciò, async...await migliora in modo significativo la leggibilità e la scalabilità del codice.

Impariamo ora come utilizzarla!

*/

// Esempio di tre modi partendo con le callback functions, sintassi nativa delle promise e async await
// const fs = require('fs');
// const promisifiedReadfile = require('./fileAggiuntivi/promifiedReadfile');
// const { resolve } = require('path');
      
// 1. Versione tradizionale con la callback: 
// fs.readFile('./fileAggiuntivi/file.txt', 'utf-8', (err, data) => {
//     if (err) throw err;
//     let firstSentence = data;
//     fs.readFile('./fileAggiuntivi/file2.txt',  'utf-8', (err, data) => {
//     if (err) throw err;
//     let secondSentence = data;
//     console.log(firstSentence, secondSentence);
//     });
// });

/* 
Come funziona:

1. fs.readFile è asincrona e richiede una callback.

2. La seconda lettura (file2.txt) viene eseguita solo dentro la callback della prima.

3. Questo produce annidamento — un tipico esempio di callback hell.

4. Il codice funziona, ma è meno leggibile e più difficile da scalare.
*/

// 2. Versione con promise:
// let firstSentence;
// promisifiedReadfile('./fileAggiuntivi/file.txt', 'utf-8')
//   .then((data) => {
//     firstSentence = data;
//     return promisifiedReadfile('./fileAggiuntivi/file2.txt', 'utf-8');
//   })
//   .then((data) => {
//     let secondSentence = data;
//     console.log(firstSentence, secondSentence)
//   })
//   .catch((err) => {console.log(err)});


/* 
Come funziona:

1. promisifiedReadfile restituisce una Promise.

2. Il primo .then() attende la risoluzione del primo file.

3. Il secondo .then() attende la lettura del secondo file.

4. Si evita l'annidamento, il codice è più chiaro e lineare.
*/
// Versiona con async/await
// async function readFiles() {
//   let firstSentence = await promisifiedReadfile('./fileAggiuntivi/file.txt', 'utf-8');
//   let secondSentence = await promisifiedReadfile('./fileAggiuntivi/file2.txt', 'utf-8');
//   console.log(firstSentence, secondSentence);
// }

// readFiles();

/* Come funziona:

1. async indica che la funzione contiene operazioni asincrone.

2. await sospende l’esecuzione della funzione solo internamente, 
    fino alla risoluzione della Promise.

3. Il codice appare sequenziale, come nel caso sincrono, ma rimane asincrono. 
*/


/* 
===============================
La keyword async
==============================
?La keyword async:
    !viene utilizzata per scrivere funzioni che gestiscono azioni asincrone. 
Inseriamo la nostra logica asincrona all’interno di una funzione preceduta dalla keyword async. 
Successivamente, invochiamo tale funzione.

async function myFunc() {
    / Corpo della funzione
};

myFunc();


Durante questa lezione useremo dichiarazioni di funzioni async, 
ma possiamo anche creare function expression async:

const myFunc = async () => {
    / Corpo della funzione
};

myFunc();


!Una funzione async restituisce sempre una promise.
Ciò significa che possiamo utilizzare la sintassi tradizionale delle promise, 
come .then() e .catch(), con le nostre funzioni async.

Una funzione async può restituire in tre modi:

!Se la funzione non restituisce nulla, 
    !verrà restituita una promise risolta con valore undefined.

!Se la funzione restituisce un valore che non è una promise, 
    !verrà restituita una promise risolta con quel valore.

!Se la funzione restituisce una promise, 
!verrà semplicemente restituita quella promise.

Esempio:

async function fivePromise() { 
  return 5;
}

fivePromise()
  .then(resolvedValue => {
    console.log(resolvedValue);
  })  // Stampa 5


Nell’esempio sopra, anche se all’interno della funzione restituiamo il valore 5, ciò che viene effettivamente restituito quando invochiamo fivePromise() è una promise risolta con valore 5.

Quindi La parola chiave async è un meccanismo introdotto in ES8 (2017) 
?che semplifica il lavoro con operazioni asincrone basate su Promise.

Quando si antepone async davanti a una funzione:
si ottengono due effetti importanti:

1. Una funzione async restituisce sempre una Promise: 
    Anche se nel codice non scrivi manualmente una Promise, 
    il risultato viene automaticamente impacchettato in una Promise.

Esempio: 
async function prova() {
    return 5;
}

Usando la funzione:
prova().then(console.log); // stampa 5

?Senza async, il valore sarebbe restituito normalmente.
!Con async, invece, è una Promise risolta con valore 5.


2. Dentro una funzione async puoi usare await

await permette di:

1. sospendere l’esecuzione solo all’interno della funzione async

2. aspettare che una Promise venga risolta

3. riprendere quando è disponibile il risultato

Esempio semplice:

async function esempio() {
    let risultato = await Promise.resolve("OK");
    console.log(risultato);
}

esempio();


Sembra codice sincrono, ma resta asincrono.
Approfondiremo in seguito l'utilizzo di await

[!faq] **Perché async rende il codice più leggibile?**

Senza async:
fetchData()
  .then(result => process(result))
  .catch(err => console.error(err));



Con async/await
async function main() {
  try {
    const result = await fetchData();
    process(result);
  } catch (err) {
    console.error(err);
  }
}

main();
Il flusso è più chiaro, lineare e simile allo stile sincrono.


Inoltre come detto prima, il Il comportamento delle funzioni async può essere riassunto così:
1. Una funzione async restituisce sempre una Promise

    !Indipendentemente da ciò che scrivi nel return, il risultato sarà sempre incapsulato in una Promise.

2. Return senza valore → Promise risolta con undefined
async function test() {}
const result = test();
result è una Promise che si risolve con undefined.

3. Return di un valore normale → Promise risolta con quel valore
async function test() { return 42; }

Equivale a: 
promise = Promise.resolve(42);

4. Return di una Promise → la Promise viene propagata così com’è

async function test() {
  return Promise.resolve("OK");
}
Equivalentemente:

test().then(console.log) // "OK"

[!done] Vantaggi
>Perché ti permette di:
>
>trattare codice asincrono come se fosse sincrono (await)
>
>mantenere piena compatibilità con .then() e .catch()
>
>rendere il flusso di esecuzione molto più leggibile

Quindi gia da qui possiamo affermare che l'Async/await è una sintassi moderna introdotta per rendere l’uso delle Promise più semplice, leggibile e mantenibile.
Questo perché Async/await NON sostituisce le Promise: le usa.

Le Promise sono il meccanismo fondamentale di JavaScript per gestire operazioni asincrone.

La sintassi async/await è solo uno strato più comodo che si appoggia alle Promise.

Quindi:

Le Promise ci sono sempre.

Async/await è un modo alternativo di consumarle, non una tecnologia diversa.
*/

// Funzione che prende come parametro un numero
function withConstructor(num){
    // Restituisce una promise con i parametri resolve e reject
  return new Promise((resolve, reject) => {
    // Se il numero è uguale a zero 
    if (num === 0){
        // Lo stato della promise da pending diventa fulfilled e viene restituita una stringa 
      resolve('zero');

    } else {
        // Altrimenti lo stato diventa sempre fulfilled ma viene restituita una stringa diversa
      resolve('not zero');
    }
  });
}

// Invoca la funzione passandogli come argomento 0
withConstructor(0)
    // Dopodichè passo come parametro del then il parametro resolvedValue; rappr. del valore di fulfilled della promise
  .then((resolveValue) => {
    // E lo stampo in un template literal 
  console.log(` withConstructor(0) returned a promise which resolved to: ${resolveValue}.`);
});

// Refattorizzo la funzione con l'async
// Dichiaro una funzione asincrona che prende come parametro un numero
async function withAsync(num) {
    // Se il numero in inpput è zero 
    if (num ===0){
        // Ritorna la stringa zero
        return "zero"
    }else{
        // Altrimenti ritorna la stringa 'not zero'
        return "not zero"
    }
}

// Invoco la funzione e gli passo 100 come argomento
withAsync(100)
// Dopo chiamo il metodo then e stampo il messaggio di esito della promise in un template literal
.then((resolveValue) => {
    console.log(` withAsync(100) returned a promise which resolved to: ${resolveValue}.`);
})

/* 
====================
L'operatore await
====================

Nell’esercizio precedente abbiamo trattato la keyword async. 
Da sola non fa molto: 
?le funzioni async vengono quasi sempre utilizzate insieme alla keyword await all’interno del corpo della funzione.

!La keyword await può essere utilizzata solo all’interno di una funzione async.
await è un operatore: 
    !restituisce il valore risolto di una promise.
Poiché le promise si risolvono in un tempo non determinato, 
!await interrompe (o mette in pausa) l’esecuzione della funzione async finché una determinata promise non viene risolta.

Nella maggior parte delle situazioni lavoriamo con promise ritornate da funzioni. 
In genere, tali funzioni provengono da una libreria, 
e in questa lezione verranno fornite direttamente. 
Possiamo attendere la risoluzione della Promise che queste funzioni 
restituiscono utilizzando await all’interno di una funzione async.

Nell’esempio seguente, 
myPromise() è una funzione che restituisce una Promise che si risolverà 
nella stringa "I am resolved now!".

async function asyncFuncExample(){
    let resolvedValue = await myPromise();
    console.log(resolvedValue);
}

asyncFuncExample(); // Stampa: I am resolved now!


All’interno della nostra funzione async, asyncFuncExample():
utilizziamo await per sospendere l’esecuzione fino a quando 
myPromise() non è risolta, 
assegnando il valore risolto alla variabile resolvedValue.
Successivamente registriamo resolvedValue sulla console.
In questo modo possiamo gestire la logica di una promise in una forma che assomiglia al codice sincrono.



Quindi: 
await è un “pausa finché la Promise non finisce”
Quando si esegue: 
let result = await myPromise();

Succede questo: 
!1. La funzione async si ferma temporaneamente.

!2. Attende che la Promise sia risolta.

!3. result riceve il valore della risoluzione.

!4. L’esecuzione riprende dalla riga successiva.

await può essere usato solo dentro una funzione async

Questo serve a far sì che il resto del programma NON si blocchi:
si blocca solo il flusso della funzione async, non l’intero JavaScript.

Quindi con l'peratore await non si ha più bisogno di usare la funzione setTimeout per 
"aspettare" che una promise finisca: 
!await sospende automaticamente l’esecuzione fino a quando la Promise cambia stato, 
cioè:

- fulfilled → risolta correttamente

- rejected → fallita

Questo vale per entrambi gli stati finali.

Quindi l'await attende che la Promise sia in uno degli stati finali: fulfilled oppure rejected.
La differenza è:

Se la Promise è fulfilled, await ti restituisce il valore.

Se la Promise è rejected: 
    await lancia un errore (come un throw), che devi gestire con try/catch.


Quindi per fare un paragone : 
Prima (senza async/await, usando un delay):
function getData() {
  return new Promise(resolve => {
    setTimeout(() => resolve("dati pronti"), 2000);
  });
}

getData().then(console.log);

Dopo (async/await, nessun setTimeout necessario fuori):
async function main() {
    const data = await getData();
    console.log(data);
}

main();

Qui:

Non hai bisogno di metterti tu un delay.

await aspetta automaticamente che la Promise interna a getData() sia completata.

Se getData() ci mette 2 secondi, await aspetta 2 secondi.
Se ci mette 10ms, await aspetta 10ms.
Se si rompe, await solleva un errore.


*/

// Importo la funzione brainstormDinner
import brainstormDinner from './fileAggiuntivi/callbackHell.js';


// Versione nativa della promise:
// definisco funzione che non prende parametri 
function nativePromiseDinner() {
  // Invoco la funzione brainstromDinner()
  // Dopo ritorno una promise con un resolved Value 
  brainstormDinner().then((meal) => {
    // E stampo il messaggio resolved
    console.log(`I'm going to make ${meal} for dinner.`);
  });
}; 

// nativePromiseDinner()

// Refactorizziamolo con l'async/await

// Dichiaro funzione asincrono senza parametri in input 
async function announceDinner () {
  // Uso l'operatore await davanti all'invocazione della funzion brainstromDinner
  // Con l'operatore await ritorno il valore resolved della promise specificata nella funzione brainstormDinner()
  let resolved = await brainstormDinner(); 

  console.log(`I'm going to make ${resolved} for dinner.`); 
}; 

announceDinner(); 


/* 
==============================
Scrivere le funzioni async
===============================
Abbiamo visto che la keyword await:
!interrompe l’esecuzione di una funzione async finché una promise non è più nello stato pending. 
È importante non dimenticare la keyword await! 
Può sembrare ovvio, ma si tratta di un errore insidioso, 
perché la funzione continuerà comunque a essere eseguita — 
semplicemente non produrrà il risultato desiderato.

Esploreremo questo comportamento utilizzando la seguente funzione, 
che restituisce una promise che si risolve con il valore 'Yay, I resolved!' 
dopo un ritardo di 1 secondo:


let myPromise = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Yay, I resolved!')
    }, 1000);
  });
}


Ora scriveremo 
due funzioni async che richiamano myPromise():

async function noAwait() {
  let value = myPromise();
  console.log(value);
}

async function yesAwait() {
  let value = await myPromise();
  console.log(value);
}

noAwait(); // Stampa: Promise { <pending> }
yesAwait(); // Stampa: Yay, I resolved!


Nella prima funzione async, noAwait(), 
abbiamo omesso la keyword await prima di myPromise(). 
Nella seconda, yesAwait(), l’abbiamo invece utilizzata. 
La funzione noAwait() stampa Promise { <pending> } nella console. 
Senza la keyword await, l’esecuzione della funzione non viene sospesa: 
  !il console.log() nella riga successiva viene eseguito prima che la promise si sia risolta.

Ricorda:
  !l’operatore await restituisce il valore risolto di una promise. 
Utilizzandolo correttamente in yesAwait(), la variabile value assume il valore risolto della promise restituita da myPromise(), 
!mentre in noAwait() a value viene assegnato l’oggetto promise stesso.

Come gia detto in precedenza, quindi con l'operatore await 
  !l'esecuzione della funzione asincrona si ferma temporaneamente finche la promise non si risolve (fulfilled o rejected indipendentemente)

Quindi in questo caso dopo 1 secondo (o più: dipende dal tempo che ci mette la funzione ad eseguirsi e cambiare lo stato pending in fulfilled o rejected) la promise diventa fulfilled e restituisce "Yay, I resolved!"
e il console.log() stampa questa stringa.
Se omettiamo l'operatore await la promise non viene aspettata e viene restituito l'oggetto promise 
mentre con await viene restituito il valore risolto e non l'oggetto promise.
Cerchiamo di capire meglio: 
In questo esempio la promise si risolve dopo 1 secondo, 
ma potrebbe impiegare più tempo (ad esempio una richiesta HTTP, un accesso a un database, un’operazione pesante…).
La durata non cambia il comportamento di await.
QUindi cosa fa realmente await? 
Quando si scrive: 
let value = await myPromise();

succede questo:

  - la funzione async si sospende esattamente in quel punto;

  - non prosegue finché la promise non cambia stato da pending a:

    - fulfilled (risolta con successo), oppure

    - rejected (fallita).

Quando la promise si risolve:

  - se è fulfilled, await restituisce il valore risolto;

  - se è rejected, await genera un errore (che puoi gestire con try/catch).


Quindi: 
La funzione async non viene eseguita oltre quella riga finché la promise non termina, 
indipendentemente dal tempo necessario.
  Ergo: 
  ✔️ yesAwait() aspetta tutto il tempo necessario, sia che siano 2 ms, 1 secondo o 10 secondi.
  ✔️ Continua solo quando la promise è fulfilled o rejected.

In sintesi: 
await ferma l'esecuzione della funzione async fino a quando la promise non si risolve; 
senza await, il codice continua immediatamente e si ottiene la promise ancora pending.
*/

// Importo la funzione shopForBeans
import shopForBeans from './fileAggiuntivi/shopForBeans.js';

// Funzione che stampa l'elemento casuale dell'array beanTypes definito in shopForBeans
function getBeans() {

  console.log(`1. Heading to the store to buy beans...`);
  // Salvo in questa variabile il ritorno della chiamata della funzione shopForBeans: 
  // Restituisce lo staot fulfilled della promise e un elemento casuale dell'array beanTypes
  let value = shopForBeans();
  console.log(`3. Great! I'm making ${value} beans for dinner tonight!`);
}
// getBeans();
// Tuttavia l'uotput è: 
// 1. Heading to the store to buy beans...
// 3. Great! I'm making [object Promise] beans for dinner tonight!
// Perché? 
// 1. questa non è una funzione asincrona: quindi il flusso di esecuzione in questo caso e sincrono 
// 2. manca l'operatore await quindi ritorna l'oggetto Promise e non il suo valore risolto

// Refattorizzo getBeans()
async function asyncGetBeans() {
  console.log(`1. Heading to the store to buy beans...`);
  let value = await shopForBeans();
  console.log(`3. Great! I'm making ${value} beans for dinner tonight!`);
}

asyncGetBeans(); 

/* 
===================================
Gestione di Promise Dipendenti
==================================
Il vero punto di forza di async/await emerge quando
  !si ha una serie di operazioni asincrone che dipendono l’una dall’altra.
Ad esempio:
potremmo dover effettuare una richiesta di rete basata sul risultato di una query a un database. 
In questo caso, 
è necessario attendere il risultato della query prima di poter eseguire la richiesta di rete.

Con la sintassi nativa delle promise, 
questo tipo di flusso viene gestito utilizzando una catena di funzioni .then(), 
assicurandosi di restituire correttamente ciascuna promise:

function nativePromiseVersion() {
  returnsFirstPromise()
    .then((firstValue) => {
      console.log(firstValue);
      return returnsSecondPromise(firstValue);
    })
   .then((secondValue) => {
      console.log(secondValue);
    });
}


Analizziamo cosa accade all’interno della funzione nativePromiseVersion():

- All’interno della funzione vengono utilizzate due funzioni che restituiscono promise: 
  returnsFirstPromise() e returnsSecondPromise().

- Viene invocata returnsFirstPromise() e si attende la risoluzione della prima promise tramite .then().

- Nel callback del primo .then(), 
  viene stampato in console il valore risolto della prima promise (firstValue) 
  e successivamente viene restituita returnsSecondPromise(firstValue).

- Viene utilizzato un secondo .then() per stampare in console il valore risolto della seconda promise.


Ecco come potremmo scrivere una funzione async per ottenere lo stesso risultato:

async function asyncAwaitVersion() {
  let firstValue = await returnsFirstPromise();
  console.log(firstValue);
  let secondValue = await returnsSecondPromise(firstValue);
  console.log(secondValue);
}


Analizziamo cosa accade all’interno della funzione asyncAwaitVersion():

- La funzione viene dichiarata come async.

- All’interno della funzione, 
  viene creata la variabile firstValue, 
  a cui viene assegnato il risultato di await returnsFirstPromise(). 
  Questo significa che firstValue assume il valore risolto della promise attesa.

- Successivamente, firstValue viene stampato nella console.

- In seguito, viene creata la variabile secondValue, 
  a cui viene assegnato il risultato di await returnsSecondPromise(firstValue). 
  Di conseguenza, secondValue assume il valore risolto di questa promise.

- Infine, secondValue viene stampato nella console.

Sebbene l’uso della sintassi async/await consenta di scrivere meno codice, 
la riduzione del numero di righe non è l’aspetto principale.
A parità di funzionalità: 
  la versione con async/await assomiglia molto di più a codice sincrono, 
  rendendo il codice più semplice da mantenere e da debuggare.

Inoltre, la sintassi async/await facilita: 
  la memorizzazione 
  e il riutilizzo dei valori risolti dalle promise nelle fasi successive della catena, 
un’operazione decisamente più complessa da gestire con la sintassi nativa basata su .then().

Ora possiamo creare funzioni async con più istruzioni await.


Chiariamo una cosa: 
Nel contesto dell’esempio (o negli altri esempi precedenti ed in quelli futuri), 
returnsFirstPromise() e returnsSecondPromise() 
sono funzioni che restituiscono una Promise.
Il modo in cui la promise viene creata non è vincolato a setTimeout: 
quello è solo un esempio didattico per simulare un’operazione asincrona.

Esempi possibili:

1. una fetch() HTTP

2. una lettura da database

3. un setTimeout

4. qualunque API asincrona che restituisca una promise

Quindi l'async/await non rende "asincrone" le funzioni
Il punto fondamentale è: 
async/await non crea asincronia.
async/await gestisce asincronia già esistente.

La quale nasce: 
dall’uso di API asincrone (fetch, setTimeout, I/O, ecc.)

o da funzioni che restituiscono esplicitamente una Promise: 
Se returnsFirstPromise() fosse una funzione sincrona che restituisce un valore normale, await non avrebbe alcun effetto pratico.

Quindi le funzioni invocate dentro la funzione asincrono possono essere definite in due modi

1. Metodo nativo 
function returnsFirstPromise() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Primo valore");
    }, 1000);
  });
}

2. Funzioni async(che restituiscono automaticamente una promise)
async function returnsSecondPromise(value) {
  return value + " → Secondo valore";
}

In entrambi i casi: 
il valore restituito è una Promise

quindi può essere usato con await

Quindi l'async/await non elimina:

- le Promise

- setTimeout

- le API asincrone

elimina solo la necessità di scrivere esplicitamente catene di .then() e .catch()
in cambio di una sintassi più leggibile.

In conclusione: 
Le funzioni chiamate dentro una funzione async sono normali funzioni JavaScript.
✔️ Devono restituire una Promise affinché await abbia senso.
✔️ async/await è solo una forma sintattica più chiara per gestire Promise già esistenti.
✔️ L’asincronia non nasce da async/await, ma dalle operazioni asincrone sottostanti.
*/

//  Importo le funzioni asincrone dal modulo shopForBeans
import { soakTheBeans, cookTheBeans } from './fileAggiuntivi/shopForBeans.js';

// Dichiaro funzione asincrona senza parametri in input
async function makeBeans() {
  //  Uso await perché shopForBeans() restituisce una Promise:
  // l’esecuzione della funzione deve fermarsi finché la Promise non viene risolta,
  // altrimenti type conterrebbe solo l’oggetto Promise e non il valore reale
  let type = await shopForBeans();

  // Uso await perché soakTheBeans(type) dipende dal valore ottenuto in precedenza:
  // è necessario attendere che la Promise si risolva per ottenere isSoft,
  // che rappresenta lo stato effettivo dei fagioli
  let isSoft = await soakTheBeans(type);

  // Uso await perché cookTheBeans(isSoft) è l’ultima operazione asincrona della catena:
  // solo attendendo la risoluzione della Promise posso ottenere il risultato finale
  let dinner = await cookTheBeans(isSoft);

  // A questo punto tutte le Promise sono state risolte e posso usare il valore finale
  console.log(dinner);
};

makeBeans(); 



/* 
===================================
Gestire gli errori
===================================
Quando .catch() viene utilizzato all’interno di una lunga catena di promise, 
non è sempre chiaro in quale punto della catena l’errore sia stato generato. 
Questo può rendere il debugging più complesso.

Con async/await, la gestione degli errori avviene tramite le istruzioni try...catch. Utilizzando questa sintassi, non solo è possibile gestire gli errori nello stesso modo in cui si fa con il codice sincrono, ma è anche possibile intercettare sia errori sincroni che asincroni. Questo rende il debugging più semplice ed efficace.

async function usingTryCatch() {
  try {
    let resolveValue = await asyncFunction('thing that will fail');
    let secondValue = await secondAsyncFunction(resolveValue);
  } catch (err) {
    
    console.log(err); // Intercetta qualsiasi errore generato all’interno del blocco try
  }
}

usingTryCatch();


Ricorda che, poiché le funzioni async restituiscono sempre una promise, 
è comunque possibile utilizzare il metodo nativo .catch() anche con una funzione async.

async function usingPromiseCatch() {
  let resolveValue = await asyncFunction('thing that will fail');
}

let rejectedPromise = usingPromiseCatch();
rejectedPromise.catch((rejectValue) => {
  console.log(rejectValue);
});


Questo approccio viene talvolta utilizzato nello scope globale per intercettare errori finali in codice complesso.

*/

// Importo la funzione definita nel modulo cookBeanSouffle.js
import { cookBeanSouffle } from './fileAggiuntivi/cookBeanSouffle.js';

// Dichiaro funzione asincrona senza parametri 
async function hostDinnerParty() {
  // Gestisco gli stati della promise con il blocco try...catch 
  try{
    // dichiaro variabile in cui salvo la chiamata della funzione cookBeanSouffle
    // Tramite operatore await ottengo il valoe risolto della promise definita in cookBeanSouffle
    let resolvedValue = await cookBeanSouffle();
    // Loggo il valore risolto della promise in questo template literal 
    console.log(`${resolvedValue} is served!`); 

  } catch(error){ //con il catch gestico l'errore o meglio lo stato di rejected se si presenta 
    // Loggo l'errore in console 
    console.log(error); 
    // e stampo questa stringa 
    console.log("Ordering a pizza!")
  } 
}; 
hostDinnerParty();


/* 

=================================
Gestione di Promise Indipendenti
=================================
!Ricorda che await sospende l’esecuzione di una funzione async. 
Questo consente di scrivere comodamente codice in stile sincrono per gestire promise dipendenti. Ma cosa succede se una funzione async contiene più promise che non dipendono l’una dall’altra per essere eseguite?

async function waiting() {
  const firstValue = await firstAsyncThing();
  const secondValue = await secondAsyncThing();
  console.log(firstValue, secondValue);
}

async function concurrent() {
  const firstPromise = firstAsyncThing();
  const secondPromise = secondAsyncThing();
  console.log(await firstPromise, await secondPromise);
}


?Nella funzione waiting(): 
  !l’esecuzione viene sospesa finché la prima promise non si risolve; 
  !solo successivamente viene creata la seconda promise. 
  !Una volta risolta anche questa, entrambi i valori vengono stampati in console.

Nella funzione concurrent(): 
  invece, entrambe le promise vengono create senza usare await. 
  Successivamente si attende la risoluzione di ciascuna per stamparne i valori in console.

Con la funzione concurrent(): 
  le operazioni asincrone delle due promise possono essere eseguite in parallelo. 
  Quando possibile, è preferibile avviare ogni operazione asincrona il prima possibile. 
  Anche all’interno delle funzioni async, è quindi opportuno sfruttare la concorrenza, ovvero la capacità di eseguire più operazioni asincrone nello stesso intervallo di tempo.

!Nota: se si hanno più promise realmente indipendenti che si desidera eseguire completamente in parallelo, 
!è necessario utilizzare singole chiamate a .then() ed evitare di sospendere l’esecuzione con await.

Quindi quando si hanno promise indipendenti è buona pratica: 
Avviare prima tutte le promise indipendenti,
ed usare await solo quando il risultato è necessario.

In sostanza quando si hanno delle promise che non sono alle dipendenze delle promise precedenti
è buona pratica invocare subiot le funzioni che restituiscono promise senza await.
In questo modo le opreazioni asincrone partono immediatamente; senza che la seconda aspetti il risultato della prima 
e cosi via a cascata. 
Quindi nel caso delle promise indipendenti si usa l'await solo nel momento in cui serve il risultato 
Es: 
const p1 = firstAsyncThing();
const p2 = secondAsyncThing();

console.log(await p1, await p2);

Questo permette di sfurttare la cosidetta concorrenza delle promise. 

Quindi, nel caso di promise dipendenti → await immediato 
Ovvero quando una promise dipende dal risultato della precedente, è corretto (e necessario) scrivere:
const a = await firstPromise();
const b = await secondPromise(a);
const c = await thirdPromise(b);



Perché è una buona pratica

  - Ogni funzione ha bisogno del risultato precedente

  - Avviare la seconda promise prima della prima non avrebbe senso

  - await garantisce:

    - ordine logico

    - correttezza dei dati

    - codice leggibile

    - Effetto sul flusso

Le promise vengono eseguite in sequenza

Il rallentamento è voluto e necessario



Non si perde concorrenza, perché non è possibile usarla


2. Promise indipendenti → await immediato (cattiva pratica)

Quando le promise non dipendono l’una dall’altra, scrivere:

const a = await firstPromise();
const b = await secondPromise();


è sintatticamente corretto, ma concettualmente inefficiente.

Perché non è una buona pratica

  - await sospende l’esecuzione della funzione async 
    e quindi ritarda l’avvio della seconda operazione

  - Le operazioni potrebbero partire insieme

  - Il tempo totale diventa:

    - somma dei tempi invece che

    - tempo massimo tra le promise

Effetto sul flusso

Il flusso asincrono non è bloccato

Ma la funzione async perde concorrenza

Il codice risulta inutilmente più lento


4. Sintesi finale (da memorizzare)

  Promise dipendenti

    await subito

    esecuzione sequenziale

    buona pratica

  Promise indipendenti

    avviare prima le promise

    await solo sui risultati

    migliore performance

Ma cos è la concorenza nel contensto delle promise? 
Nel contesto di JavaScript, concorrenza significa:

!avviare più operazioni asincrone nello stesso intervallo di tempo,
!permettendo al runtime di gestirle contemporaneamente tramite l’event loop.

⚠️ Importante:
!Concorrenza non significa parallelismo reale sul thread JavaScript, 
!che rimane uno solo.
!Significa che più operazioni asincrone possono essere in corso allo stesso tempo.

Quindi una promise "parte" sul serio nel momento in cui la funzione che la crea vine chiamata 
non quando si usa await 
const p = firstAsyncThing(); // qui l’operazione asincrona PARTE
await p;                    // qui aspetti solo il risultato

Quindi in promise dipendenti non vi è la concorenza poiché la seconda operazione non può partire 
prima della prima operazione.
Mentre nel caso di promise indipendenti la concorenza è sfruttabile: 
const p1 = firstAsyncThing();
const p2 = secondAsyncThing();

const a = await p1;
const b = await p2;

Cosa succede:

!firstAsyncThing() e secondAsyncThing() vengono chiamate subito

!Entrambe le operazioni asincrone sono attive contemporaneamente

!Il tempo totale è quello dell’operazione più lenta
Questa è concorrenza delle promise.
*/

import { cookBeans, steamBroccoli, cookRice, bakeChicken } from './fileAggiuntivi/library2.js';

// Funzione asincrona senza parametri 
async function serveDinner() {
  // Dichiaro 4 variabili a cui assengno rispettivamente i quattro oggetti promise e non i valori risolti 
  const vegetablePromise = steamBroccoli(); 
  const starchPromise = cookRice(); 
  const proteinPromise = bakeChicken(); 
  const sidePromise = cookBeans(); 
  console.log(`Dinner is served. We're having ${await vegetablePromise}, 
    ${await starchPromise}, ${await proteinPromise}, and ${await sidePromise}.`)
}; 

serveDinner()


/* 
=============================
Await Promise.all()
============================
Un altro modo per sfruttare la concorrenza quando si hanno più promise 
che possono essere eseguite simultaneamente consiste nell’utilizzare Promise.all() con await.

?È possibile passare a Promise.all() un array di promise come argomento; 
  !il metodo restituirà una singola promise. 
Questa promise verrà risolta solo quando tutte le promise presenti 
nell’array di argomento saranno risolte. 
Il valore di risoluzione di questa promise sarà un array contenente 
i valori risolti di ciascuna promise dell’array iniziale.

async function asyncPromAll() {
  const resultArray = await Promise.all([
    asyncTask1(),
    asyncTask2(),
    asyncTask3(),
    asyncTask4()
  ]);

  for (let i = 0; i < resultArray.length; i++) {
    console.log(resultArray[i]);
  }
}

Nell’esempio sopra, 
  !- si attende la risoluzione di Promise.all(), 
    !che è stato invocato passando un array contenente quattro promise (restituite dalle funzioni chiamate). 
  !- Successivamente, si itera sull’array resultArray stampando ciascun elemento nella console. 
  !- Il primo elemento dell’array corrisponde al valore risolto della promise restituita da asyncTask1(), 
  - il secondo a quello di asyncTask2(), e così via.

Promise.all() consente di sfruttare l’asincronicità:
  poiché ciascuna delle quattro operazioni asincrone può essere eseguita 
  in modo concorrente. 
?Inoltre, Promise.all() presenta il vantaggio del fail-fast: 
  !ovvero non attende il completamento delle altre operazioni asincrone se anche una sola promise viene rigettata. 
Non appena la prima promise dell’array viene rigettata, 
la promise restituita da Promise.all() viene rigettata con lo stesso motivo.

Come accadeva con le promise native: 
Promise.all() rappresenta una scelta appropriata quando più operazioni asincrone sono tutte necessarie, 
ma nessuna deve attendere il completamento delle altre prima di essere eseguita.

Quindi nella maggior parte dei casi await Promise.all() rappresenta la best practice quando si hanno promise indipendenti.
Questo perché: 
1. Avvia tutte le operazioni asincrone immediatamente

2. Sfrutta la concorrenza in modo esplicito

3. Rende il codice più chiaro e dichiarativo

4. Attende tutti i risultati in un unico punto

5. Gestisce correttamente gli errori (fail-fast)

Esempio: 
const [a, b, c] = await Promise.all([
  firstAsyncThing(),
  secondAsyncThing(),
  thirdAsyncThing()
]);

Qui è immediatamente chiaro che:

  - le operazioni sono indipendenti;

  - devono partire insieme;

  - servono tutte per continuare.

Mentre con il metodo manuale, l'approcio è valido ma meno espressivo 
const p1 = firstAsyncThing();
const p2 = secondAsyncThing();

const a = await p1;
const b = await p2;


✔️ Corretto
❌ Meno leggibile
❌ Intenzione meno esplicita


L'unico punto critico è il fail-fast: 
!Promise.all() fallisce appena una promise viene rigettata.

Questo è:

  !un vantaggio se tutti i risultati sono indispensabili

  !uno svantaggio se vuoi comunque ottenere i risultati validi

6. Sintesi finale (da memorizzare)

Promise indipendenti + tutte necessarie
→ ✅ await Promise.all()

Promise dipendenti
→ ❌ Promise.all()
→ ✅ await sequenziale

Promise indipendenti + tolleranza agli errori
→ ❌ Promise.all()
→ ✅ Promise.allSettled()

*/
// Usiamo le stesse funzioni del modulo library2.js

// Creiamo una stessa funzione come serveDinner() ma usando il Promise.all()
async function serveDinnerAgain() {
  let foodArray = await Promise.all([steamBroccoli(), cookRice(), 
    bakeChicken(), cookBeans()]); 
  console.log(`Dinner is served. We're having ${foodArray[0]}, ${foodArray[1]},
    ${foodArray[2]} and ${foodArray[4]}`)
}

serveDinnerAgain();