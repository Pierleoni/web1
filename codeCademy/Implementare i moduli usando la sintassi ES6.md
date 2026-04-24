# Cosa sono i moduli 
I moduli sono porzioni riutilizzabili di codice presenti in un file, 
che possono essere esportate e successivamente importate per essere utilizzate in un altro file.
Un programma modulare è un programma:
    **i cui componenti possono essere separati, utilizzati singolarmente e ricombinati per creare un sistema complesso.**

Si consideri il seguente diagramma di un ipotetico programma scritto nel file my_app.js:

(diagramma di un programma modulare: moduli separati per matematica, logica del database, logica del server e formattazione delle date vengono combinati per creare un programma complesso)

>*Nota: i termini “modulo” e “file” sono spesso utilizzati in modo intercambiabile.*

Invece di scrivere l’intero programma all’interno di my_app.js, 
i suoi componenti vengono suddivisi in moduli separati, ognuno dei quali gestisce un compito specifico.
Ad esempio:

- il modulo `database_logic.js`:
    può contenere codice per memorizzare e recuperare dati da un database ;

- il modulo `date_formatting.js`:
    può contenere funzioni progettate per convertire facilmente valori di data da un formato a un altro (un problema comune tra i programmatori!).

Questa strategia modulare è nota come _separazione delle responsabilità (separation of concerns)_ :
ed è utile per diversi motivi. Quali potrebbero essere questi motivi?



Isolando il codice in file separati, chiamati moduli, è possibile:

1. trovare, correggere e fare debug del codice più facilmente;

2. riutilizzare e riciclare la logica già definita in diverse parti dell’applicazione;

3. mantenere le informazioni private e protette dagli altri moduli;

4. evitare l’inquinamento dello spazio dei nomi globale e potenziali collisioni di nomi, selezionando con attenzione le variabili e i comportamenti che carichiamo in un programma.

L’implementazione dei moduli in un programma richiede una minima gestione. 
Nel resto di questo articolo verranno trattati i moduli ES6:

- l’uso dell’istruzione export per esportare codice da un file, in modo che le sue funzioni e/o i suoi dati possano essere utilizzati da altri file/moduli;

- l’uso dell’istruzione import per importare funzioni e/o dati da un altro modulo.

## Implementazione di moduli in JS: CommonJS vs. ES6
Prima di iniziare, è opportuno notare che esistono diversi modi di implementare i moduli a seconda dell’ambiente di esecuzione in cui il codice viene eseguito. 
In JavaScript, ci sono due principali ambienti di runtime, e ciascuno ha una propria implementazione preferita dei moduli:

1. L’ambiente di runtime Node supporta di default i moduli CommonJS, che utilizzano una sintassi diversa basata su module.exports e require().

2. L’ambiente di runtime del browser utilizza i moduli ES6.

Per ulteriori informazioni sugli ambienti di runtime e sui moduli CommonJS, è possibile consultare i due articoli indicati.

I moduli ES6 possono essere utilizzati anche all’interno dell’ambiente di runtime Node, ma ciò richiede una piccola configurazione aggiuntiva.

##### Una breve storia dei moduli JavaScript nel browser

Nei primi anni dello sviluppo web, l’utilizzo di JavaScript era piuttosto limitato. 
Un piccolo script per aggiungere un po’ di interattività a una pagina e un altro per automatizzare qualche semplice operazione. 
Oggi, invece, JavaScript domina il web e gli script sono cresciuti fino a diventare strutture estese e complesse. Secondo alcuni studi, la dimensione media di un sito web, in termini di kilobyte di JavaScript trasferiti, è quasi raddoppiata tra il 2015 e il 2025.

Queste statistiche non vogliono descrivere un futuro cupo per lo sviluppo web. 
Le applicazioni web alimentano gran parte della società moderna e sono oggi molto più potenti di quanto si potesse immaginare quando il World Wide Web venne creato nel 1989. Servono invece a chiarire quanto sia necessario introdurre modularità man mano che le dimensioni e le funzionalità degli script aumentano.

Sebbene librerie per implementare moduli esistessero da tempo, la sintassi nativa per farlo è stata introdotta solo nel 2015 con il rilascio di ECMAScript 6 (ES6). Da allora, i moduli ES6 sono stati adottati dalla maggior parte dei browser moderni come approccio di riferimento per la creazione di applicazioni modulari nel browser.


### Implementare i moduli ES6 nel browser

Vediamo come implementare i moduli nel browser attraverso un esempio. Supponiamo di voler creare una semplice applicazione web in cui un testo nascosto viene rivelato quando si preme un pulsante.

Per creare questo sito, è possibile realizzare due file, secret-messages.html e secret-messages.js, e salvarli insieme in una cartella chiamata secret-messages:
```lua
secret-messages/
|-- secret-messages.html
|-- secret-messages.js
```

Ecco il contenuto del file HTML:
```html
<!-- secret-messages.html --> 
<html>
  <head>
    <title>Secret Messages</title>
  </head>
  <body>
    <button id="secret-button"> Press me... if you dare </button>
    <p id="secret-p" style="display: none"> Modules are fancy! </p>
    <script src="./secret-messages.js"> </script>
  </body>
</html>
```

- `secret-messages.html`:
    genera un elemento `<button>` 
    e un elemento `<p>` nascosto tramite display: none.

- Successivamente carica lo script secret-messages.js usando `<script src="./secret-messages.js">`.
    Il prefisso `./`:
        **indica che il file si trova nella stessa cartella del file HTML che lo sta referenziando.**

Ora analizziamo il file JavaScript:
```js
/* secret-messages.js */
const buttonElement = document.getElementById('secret-button');
const pElement = document.getElementById('secret-p');

const toggleHiddenElement = (domElement) => {
    if (domElement.style.display === 'none') {
      domElement.style.display = 'block';
    } else {
      domElement.style.display = 'none';
    }
}

buttonElement.addEventListener('click', () => {
  toggleHiddenElement(pElement);
});
```

Nel file `secret-messages.js`: 
    vengono creati oggetti DOM (Document Object Model) per riferirsi al pulsante e al paragrafo tramite l’API del DOM, usando `document.getElementById`.
    Questi oggetti sono memorizzati in buttonElement e pElement.

- Viene dichiarata la funzione `toggleHiddenElement`:
    che accetta un elemento DOM e lo mostra o nasconde a seconda del valore di style.display.

- Infine, viene aggiunto un event listener su buttonElement: 
    che ascolta l’evento 'click' e, quando si verifica, chiama toggleHiddenElement(pElement).

#### Estendere l’esempio a una seconda pagina
Supponiamo ora di voler creare una seconda pagina con la stessa logica, ma che questa volta riveli un’immagine invece del testo. 
La struttura dei file sarebbe:

```lua
secret-image/
|-- secret-image.html
|-- secret-image.js
```

Il file HTML:
```html
<!-- secret-image.html --> 
<html>
  <head>
    <title>Secret Image</title>
  </head>
  <body>
    <button id="secret-button"> Want to see something cool? </button>
    <img id="secret-img" src="imageURL.jpg" style="display: none">
    <script src="./secret-image.js"> </script>
  </body>
</html>
```

Il file JavaScript:
```js
/* secret-image.js */
const buttonElement = document.getElementById('secret-button');
const imgElement = document.getElementById('secret-img');

const toggleHiddenElement = (domElement) => {
    if (domElement.style.display === 'none') {
      domElement.style.display = 'block';
    } else {
      domElement.style.display = 'none';
    }
}

buttonElement.addEventListener('click', () => {
  toggleHiddenElement(imgElement);
});
```
Gran parte del codice è identica a quella del primo esempio. 
In particolare, la funzione toggleHiddenElement() è stata copiata integralmente da secret-messages.js.

##### Perché questo approccio è problematico?

**Avere due copie distinte ma identiche della stessa funzione può creare problemi di manutenzione.** 
Se si dovesse trovare un bug nella funzione, la correzione andrebbe applicata in due file diversi, con possibili omissioni o incoerenze.

Un approccio molto più robusto consiste nel creare un unico modulo che esporti la funzione toggleHiddenElement. 
In questo modo:

- entrambi i siti possono importare e utilizzare la stessa identica funzione

- eventuali aggiornamenti verranno effettuati una sola volta, nel modulo

- il modulo può esportare ulteriori funzioni riutilizzabili, riducendo ulteriormente ripetizioni e ridondanze

### Sintassi ES6 per i Named Export 
Un modulo deve essere interamente contenuto all’interno di un singolo file. Occorre quindi innanzitutto stabilire dove posizionare il nuovo modulo nel file system. 
Poiché deve essere utilizzato da entrambi i progetti, è opportuno collocarlo in una posizione accessibile ad entrambi. 
La struttura dei file, contenente i due progetti e il nuovo modulo (che chiameremo dom-functions.js), potrebbe essere la seguente:
```lua
secret-image/
|-- secret-image.html
|-- secret-image.js
secret-messages/
|-- secret-messages.html
|-- secret-messages.js
modules/
|-- dom-functions.js    <-- nuovo file modulo
```

All’interno di dom-functions.js:
    **le funzioni che si desidera riutilizzare — come toggleHiddenElement — possono essere esportate utilizzando la sintassi dei named export:**

```js
export { resourceToExportA, resourceToExportB, ... }
```


Con questa sintassi, i nomi delle risorse da esportare vengono elencati tra parentesi graffe, separati da virgole. 
Il seguente esempio mostra come utilizzare i named export nel nuovo modulo dom-functions.js:
```js
/* dom-functions.js */
const toggleHiddenElement = (domElement) => {
  if (domElement.style.display === 'none') {
    domElement.style.display = 'block';
  } else {
    domElement.style.display = 'none';
  }
}

const changeToFunkyColor = (domElement) => {
  const r = Math.random() * 255;
  const g = Math.random() * 255;
  const b = Math.random() * 255;
        
  domElement.style.background = `rgb(${r}, ${g}, ${b})`;
}

export { toggleHiddenElement, changeToFunkyColor };
```

Vediamo brevemente come funziona questo modulo:

- La funzione `toggleHiddenElement` è dichiarata come in precedenza:
    Accetta un elemento DOM come argomento e lo mostra o nasconde in base al suo valore corrente di display.

- La nuova funzione `changeToFunkyColor`:
    accetta anch’essa un elemento DOM e ne modifica il colore di sfondo impostando un valore RGB casuale.

Entrambe le funzioni vengono esportate tramite l’istruzione export di ES6.

Le funzioni esportate sono ora disponibili per essere importate e utilizzate da altri file.

Nota: per provare questo esempio sul proprio computer è necessario avviare un server locale, altrimenti si incontreranno problemi relativi alla CORS policy.


#### Sintassi alternativa per i Named Export

Oltre alla sintassi che elenca tutti i named export insieme, 
è possibile esportare ogni valore individualmente applicando la keyword export direttamente alla dichiarazione della variabile.
Lo stesso modulo può essere riscritto in questo modo:
```js
/* dom-functions.js */
export const toggleHiddenElement = (domElement) => {
  // logica omessa...
}

export const changeToFunkyColor = (domElement) => {
  // logica omessa...
}
```

In questo caso, ogni funzione viene esportata singolarmente al momento della dichiarazione.

### Sintassi ES6 per l’importazione nominativa (Named Import Syntax)

La sintassi ES6 per importare risorse esportate nominalmente da un modulo è simile a quella per l’esportazione:

import { exportedResourceA, exportedResourceB } from '/path/to/module.js';


Aggiorniamo ora il programma secret-messages in modo che importi funzionalità da dom-functions.js.
Questo richiede due passaggi importanti. 
Per prima cosa, aggiorna secret-messages.js:
```js
/* secret-messages.js */
import { toggleHiddenElement, changeToFunkyColor } from '../modules/dom-functions.js';

const buttonElement = document.getElementById('secret-button');
const pElement = document.getElementById('secret-p');

buttonElement.addEventListener('click', () => {
  toggleHiddenElement(pElement);
  changeToFunkyColor(buttonElement);
});
```

Vediamo cosa è cambiato:

- In `secret-messages.js`, le funzioni `toggleHiddenElement` e `changeToFunkyColor` vengono importate dal modulo `../modules/dom-functions.js`.

Il prefisso `../` indica che la cartella `modules/` si trova nella stessa directory della cartella padre di `secret-messages/`.

- Quando si clicca il pulsante, viene chiamata la funzione importata `toggleHiddenElement()` passando `pElement` come argomento.

- Inoltre, `changeToFunkyColor()` viene chiamata con `buttonElement`:
    modificandone il colore di sfondo in modo casuale.

Ora devi aggiornare anche secret-messages.html:
```html
<!-- secret-messages.html --> 
<html>
  <head>
    <title>Secret Messages</title>
  </head>
  <body>
    <button id="secret-button"> Press me... if you dare </button>
    <p id="secret-p" style="display: none"> Modules are fancy! </p>
    <script type="module" src="./secret-messages.js"> </script>
  </body>
</html>
```

La modifica è sottile — riesci a individuarla?

L’unica differenza è l’aggiunta dell’attributo `type="module"` nello `<script>`.
Se questo attributo manca, alcuni browser possono generare un errore. 
Ad esempio, in Chrome potresti vedere:

```js
Uncaught SyntaxError: Cannot use import statement outside a module
```

Questi sono i concetti fondamentali per esportare e importare utilizzando la sintassi export e import dell’ES6!


### Rinominare le importazioni per evitare conflitti di nomi

I conflitti di nomi sono inevitabili: 
    può capitare che le risorse che vuoi importare abbiano lo stesso nome di un valore già presente nel tuo programma (o proveniente da un altro modulo importato).

Ad esempio, supponiamo di avere accesso a due moduli, greeterEspanol.js e greeterFrancais.js, ciascuno dei quali esporta una funzione chiamata greet():
```js
/* dentro greeterEspanol.js */
const greet = () => {
  console.log('hola');
}
export { greet };

/* dentro greeterFrancais.js */
const greet = () => {
  console.log('bonjour');
}
export { greet };
```

Ora, supponiamo di voler usare entrambe le funzioni in un programma chiamato main.js, che simula una conversazione tra uno spagnolo e un francese.
```js
import { greet } from 'greeterEspanol.js';
import { greet } from 'greeterFrancais.js';
```

Il codice sopra genererà un errore alla seconda riga, perché l’identificatore greet è già stato definito alla riga 1.

Fortunatamente, **ES6 prevede una sintassi per rinominare le risorse importate usando la parola chiave as**. 
Ad esempio:
```js
import { exportedResource as newlyNamedResource } from '/path/to/module';
```

Applichiamo questa sintassi in main.js per evitare conflitti di nomi:

/* main.js */
import { greet as greetEspanol } from 'greeterEspanol.js';
import { greet as greetFrancais } from 'greeterFrancais.js';

greetEspanol(); // Stampa: hola
greetFrancais(); // Stampa: bonjour


Ora entrambe le funzioni importate possono essere chiamate in main.js usando i nuovi identificatori: greetEspanol e greetFrancais.


### Export e Import di Default
Finora, gli esempi hanno utilizzato la sintassi di export/import nominale (named), in cui le risorse di un modulo vengono esportate singolarmente per nome.

Ogni modulo ha anche la possibilità di esportare **un singolo valore a rappresentare l’intero modulo, chiamato default export.** 
Spesso, anche se non sempre, 
    **il valore di default è un oggetto che contiene l’intero insieme di funzioni e/o valori di dati di un modulo.**

La sintassi per esportare un oggetto di default è la seguente:
```js
const resources = { 
    valueA, 
    valueB 
}
export { resources as default };

```

Con questa sintassi, l’oggetto che contiene le risorse del modulo viene prima dichiarato e poi esportato nella riga successiva. 
A prima vista, potrebbe sembrare che l’oggetto resources venga esportato come export nominale, 
*ma la clausola as default rinomina l’oggetto esportato in default, un identificatore riservato che può essere assegnato a un solo valore esportatom*.
Esiste anche una sintassi abbreviata, in cui il valore che segue export default è direttamente il valore di default da esportare:

```js
const resources = {
    valueA,
    valueB
}
export default resources;
```
#### Importare valori di default

La sintassi per importare export di default è la seguente:
```js
import importedResources from 'module.js';
```

Nota come le parentesi graffe siano assenti dalla dichiarazione di import.
Questa sintassi è in realtà una scorciatoia per:
```js
import { default as importedResources } from 'module.js';
```

*e il valore di default importato può essere assegnato a qualsiasi nome scelto dal programmatore*.

Va notato che se l’export di default è un oggetto:
    **i valori al suo interno non possono essere estratti fino a dopo l’importazione dell’oggetto**, come nell’esempio seguente:
```js
// Questo funziona...
import resources from 'module.js';
const { valueA, valueB } = resources;

// Questo non funziona...
import { valueA, valueB } from 'module.js';
```

Riprendendo l’esempio precedente, il modulo `dom-functions.js` può essere riscritto per usare un export di default in questo modo:
```js
/* dom-functions.js */
const toggleHiddenElement = (domElement) => {
    if (domElement.style.display === 'none') {
      domElement.style.display = 'block';
    } else {
      domElement.style.display = 'none';
    }
}

const changeToFunkyColor = (domElement) => {
    const r = Math.random() * 255;
    const g = Math.random() * 255;
    const b = Math.random() * 255;
        
  domElement.style.background = `rgb(${r}, ${g}, ${b})`;
}

const resources = { 
    toggleHiddenElement, 
    changeToFunkyColor
};
export default resources;
```

Questo oggetto esportato di default può ora essere utilizzato all’interno di secret-messages.js in questo modo:
```js
import domFunctions from '../modules/dom-functions.js';

const { toggleHiddenElement, changeToFunkyColor } = domFunctions;

const buttonElement = document.getElementById('secret-button');
const pElement = document.getElementById('secret-p');

buttonElement.addEventListener('click', () => {
  toggleHiddenElement(pElement);
  changeToFunkyColor(buttonElement);
});
```

Nota come `toggleHiddenElement` e `changeToFunkyColor` siano ora metodi dell’oggetto importato chiamato domFunctions e vengano estratti usando la sintassi di destructuring di ES6.
Va sottolineato che l’identificatore domFunctions può essere scelto liberamente dal programmatore.

Se vuoi, la sintassi mostrata sopra è equivalente a:
```js
import { default as domFunctions } from '../modules/dom-functions.js';
```