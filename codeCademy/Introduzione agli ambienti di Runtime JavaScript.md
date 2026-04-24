# Introduzione agli Ambienti di Runtime JavaScript
Introduzione all’ambiente di runtime di Node e all’ambiente di runtime del browser.


## Che cos’è un ambiente di runtime?
**Un ambiente di runtime è il contesto in cui il programma viene eseguito.**

Esso determina:

- quali oggetti globali il programma può utilizzare;

- come il programma verrà eseguito.

In JavaScript esistono due ambienti di runtime principali:

1. l’ambiente di runtime del browser (come Chrome o Firefox);

2. l’ambiente di runtime Node.

### L’Ambiente di Runtime di un Browser

Il luogo più comune in cui viene eseguito codice JavaScript è il browser.
Ad esempio, utilizzando un qualsiasi editor di testo, è possibile creare un file chiamato `my_website.html` e inserirvi il seguente codice HTML:

```html
<!-- my_website.html -->
<html>
  <body>
    <h1> My Website </h1>
    <script> window.alert('Hello World'); </script>
  </body>
</html>
```

Dopo aver salvato il file:

1. Aprire un browser.

2. Caricare il file tramite File > Open File > my_website.html.

Al caricamento:

- lo script `<script></script>` verrà eseguito,

- `window.alert()` mostrerà un pop-up con il testo **"Hello World"**.

### Da dove proviene `window.alert()`?
**La risposta è che il codice viene eseguito nell’ambiente di runtime del browser.**
L’oggetto window e i suoi metodi (come `.alert()`) sono integrati nel browser e sono disponibili a qualsiasi programma eseguito al suo interno.

>**È possibile provare anche window.prompt() o window.confirm().**

Le applicazioni create ed eseguite nel browser sono chiamate applicazioni front-end.
Per molto tempo il JavaScript è stato eseguibile solo nei browser, ed era quindi utilizzato esclusivamente per il front-end.

Per creare applicazioni back-end era necessario ricorrere ad altri linguaggi, come Java o PHP.


### L'ambiente di Runtime Node 
Nel 2009 viene creato Node.js:
    lo scopo è di permettere l’esecuzione del JavaScript al di fuori del browser, rendendo possibile realizzare applicazioni full-stack utilizzando un unico linguaggio.

Node è un ambiente di runtime completamente diverso dal browser:

- non dispone dell’oggetto window né dei suoi metodi;

- offre invece funzionalità dedicate al back-end: accesso al file system, ai database, alla rete, ecc.

Esempio

Si consideri un file chiamato my-app.js:
```js
// my-app.js
console.log(process.env.PWD);
```

Si usa `console.log()` invece di `window.alert()`: 
    poiché **l’oggetto window non esiste in Node**.

`process`:
    è un oggetto fornito da Node che contiene informazioni sull’esecuzione del file JavaScript.
`process.env`:
    contiene le variabili d'ambiente, 
tra cui `process.env.PWD`:
    restituisce la directory corrente (Print Working Directory).

Per eseguire il file:

1. Assicurarsi di aver installato Node.

2. Aprire un terminale.

3. Digitare:
```shell
$ node my-app.js
/path/to/working/directory
```

### Il REPL di Node
È possibile avviare Node senza specificare un file:
```powershell
$ node
> process.env.HOME
'/home/ccuser'
```
In questo caso si apre il REPL (Read–Eval–Print–Loop), un ambiente interattivo in cui è possibile eseguire direttamente comandi JavaScript.

#### Riepilogo
**Un ambiente di runtime è il luogo in cui un programma viene eseguito.**

Il codice JavaScript può essere eseguito in due ambienti principali:

1. Ambiente di runtime del browser

- utilizzato dalle applicazioni front-end;

- mette a disposizione l’oggetto window e tutte le API del browser.

2. Ambiente di runtime Node

utilizzato dalle applicazioni back-end;

offre accesso a file system, database e rete del server.

Le differenze tra i due ambienti determinano le funzionalità disponibili e il tipo di applicazioni che è possibile sviluppare.