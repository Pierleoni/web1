# Le versioni di JS: ES6 e prima 
Potresti aver visto il termine “ES6” o “JavaScript ES6” e aver pensato a cosa significhi realmente. Bene, non chiedertelo più, perché ora approfondiremo cos’è ES6 e come si relaziona a JavaScript!

Per prima cosa, facciamo un passo nella storia: - -      JavaScript è stato introdotto nel 1995 dalla società Netscape Communications come linguaggio di scripting per consentire a designer e programmatori di interagire con le pagine web. L’anno successivo, Netscape inviò JavaScript a un’organizzazione per lo sviluppo di standard chiamata Ecma International, con l’obiettivo di creare standard per un linguaggio di scripting (un tipo di linguaggio di programmazione). Nel 1997, Ecma International pubblicò ECMA-262, che definisce gli standard per la prima versione di un linguaggio di scripting chiamato ECMAScript, abbreviato in ES.

Questi nuovi standard ECMAScript fornivano regole per l’architettura delle funzionalità di JavaScript. Con l’emergere di nuovi paradigmi di programmazione e la richiesta di nuove funzionalità da parte degli sviluppatori, le versioni più recenti di ECMAScript hanno fornito una base per garantire coerenza tra le versioni nuove e vecchie di JavaScript.

Per distinguere completamente la differenza tra JavaScript ed ECMAScript: se vuoi creare un’applicazione o un programma, puoi usare JavaScript; se invece vuoi creare un nuovo linguaggio di scripting, puoi seguire le linee guida stabilite da ECMAScript. Dunque, quando vedi ES6 o JavaScript ES6, significa che quella versione di JavaScript segue le specifiche della sesta edizione di ECMAScript! Potresti anche vedere ES2015 al posto di ES6, ma entrambi i termini si riferiscono alla stessa sesta edizione di ECMAScript, rilasciata nel 2015.

Dai un’occhiata alla timeline qui sotto per vedere come JavaScript si è evoluto nel corso degli anni:
v. immagine 'l'evoluzioneDiJS.png'.


Ora potresti chiederti: cosa rende ancora rilevante un aggiornamento del 2015, quando esistono versioni più recenti come ES7 ed ES8?

Ebbene, nonostante il rilascio di versioni successive, ES6 è in realtà il più grande aggiornamento mai fatto a ECMAScript fin dalla prima edizione del 1997! Alcuni sviluppatori si riferiscono persino a ES6 come “Modern JavaScript” per via delle numerose e importanti novità introdotte. 
Sono state aggiunte moltissime funzionalità utili per gli sviluppatori JavaScript, tra cui:

- nuovi keyword come let e const per dichiarare variabili

- una nuova sintassi per le funzioni con le arrow functions

- la possibilità di creare Classi

- parametri con valori di default

- Promises per gestire azioni asincrone

- e molte altre!

I browser moderni ormai supportano la maggior parte delle funzionalità introdotte da ES6, permettendo agli sviluppatori di sfruttare pienamente queste innovazioni. ES6 consente in definitiva ai programmatori di risparmiare tempo e scrivere codice più conciso. Ad esempio, considera la sintassi pre-ES6 per le funzioni espresse:

```
var greeting = function() {
  console.log('Hello World!');  
};
```

Con le arrow function introdotte nel ES6, possiamo trasformare questa espressione cosi: 
```
const greeting = () => console.log('Hello World'); 
```

Tuttavia, le arrow functions non sono semplici riscritture sintattiche. Come per altre funzionalità introdotte con ES6, esistono vantaggi e compromessi da considerare. Nonostante ciò, c’è stata una forte adozione di ES6 nella comunità di sviluppo. Vantaggi come la nuova sintassi ES6 rendono più semplice utilizzare un paradigma di programmazione molto diffuso, la programmazione orientata agli oggetti (OOP). Grazie a questo cambiamento, gli sviluppatori provenienti da altri linguaggi basati su OOP trovano più agevole passare a JavaScript e iniziare a usarlo.

Un altro motivo della popolarità di ES6 è legato all’uso massiccio di ES6 in framework molto diffusi, come React. Dunque, se desideri imparare i nuovi strumenti e framework moderni, dovrai inevitabilmente imparare anche ES6.

Detto questo, non dobbiamo ignorare il codice legacy, cioè le versioni precedenti di JavaScript. Infatti, molti progetti sono ancora costruiti e mantenuti utilizzando codice legacy. Se vuoi avere la possibilità e la libertà di lavorare su qualsiasi tipo di progetto JavaScript, dovresti familiarizzare sia con la sintassi pre-ES6 sia con quella ES6. 

