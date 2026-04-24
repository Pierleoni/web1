/* 
===========================================
Introduzione alle richieste POST con Fetch
===========================================
Nell’esercizio precedente abbiamo scritto correttamente 
una richiesta GET utilizzando la Fetch API 
e abbiamo gestito le Promise per ottenere suggerimenti di parole da Datamuse. 


Ora impareremo come usare fetch() per costruire richieste POST.

Osserva il diagramma sulla destra: 
mostra il codice di base per una richiesta POST usando fetch().

Nota che la chiamata a fetch() accetta due argomenti:

    - un endpoint;

    - un oggetto che contiene le informazioni necessarie per la richiesta POST.

L’oggetto passato come secondo argomento alla funzione fetch() 
contiene due proprietà:

method, con valore 'POST';

body, con valore JSON.stringify({ id: '200' }).

Questo secondo argomento specifica che la richiesta è di tipo POST e definisce quali informazioni vengono inviate all’API.

Una richiesta POST andata a buon fine restituisce un corpo della risposta, il cui contenuto varia in base a come l’API è stata progettata.

Il resto della richiesta è identico a quello di una GET. Alla funzione fetch() viene concatenato un metodo .then() per:

verificare la risposta;

restituirla in caso di successo;

sollevare un’eccezione in caso di errore di rete.

Infine, viene concatenato un secondo .then(), che permette di utilizzare il valore risolto della Promise nel modo desiderato.


==========================
Fare una richiesta di POST
==========================
Nell’esercizio precedente abbiamo analizzato il codice di base per effettuare una richiesta POST utilizzando fetch() e .then(). 
In questo esercizio useremo proprio quel codice di base per accorciare un URL tramite l’API Rebrandly URL Shortener.

Per procedere, 
sarà necessario disporre di una chiave API di Rebrandly. 
A tal fine, è possibile consultare la guida alla registrazione di Rebrandly per configurare correttamente il proprio account API.

*/
/* 
Gestione di una richiesta POST

Nell’esercizio precedente abbiamo configurato la richiesta POST fornendo l’endpoint e l’oggetto contenente tutte le informazioni necessarie. In questo esercizio, ci occuperemo della gestione della risposta.

La richiesta restituisce una Promise che potrà essere risolta o rigettata.
Se la promise viene risolta, 
possiamo controllare e restituire la risposta. 
Successivamente, possiamo concatenare un altro metodo .then(), 
gestire l’oggetto JSON restituito e visualizzare le informazioni sulla nostra pagina web.

Cosa significa "gestire una richiesta POST"
!Una richiesta POST viene usata per inviare dati a un server. 
Ad esempio, potresti voler inviare i dati di un form o creare una nuova risorsa in un database.

In JavaScript, 
queste richieste vengono spesso gestite con fetch():
  !che restituisce sempre una Promise.

Riprendiamo la fetch usata prima in shortenUrl: 
fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Marco' })
})


Quando eseguiamo una richiesta POST:

fetch() restituisce una Promise che rappresenta la richiesta in corso

La Promise può andare in due stati:

resolved → richiesta completata con successo

rejected → richiesta fallita (errore di rete, endpoint non raggiungibile, ecc.)


Quindi come facciamo a gestire la risposta? 

Dopo che la Promise si è risolta, possiamo:

1. Verificare la risposta (es. response.ok)

2. Convertire la risposta in JSON (response.json())

3. Usare i dati nella nostra applicazione, ad esempio per mostrarli nella pagina web

Esempio : 
fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Marco' })
})
.then(response => response.json())  // converto la risposta in JSON
.then(data => {
  console.log(data); // visualizzo i dati ricevuti
});


Esempio equivalente con async/await:
async function postData() {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Marco' })
  });
  const data = await response.json();
  console.log(data);
}

postData();

*/

// Dichiaro costante apiKey che contiene la chiave di autenticazione per l'API Rebrandly
// Questa chiave è necessaria per autorizzare le richieste HTTP verso il servizio 
const apiKey = 'b21ddf3cfbe74bafa802c092d8fa056a';

// Dichiaro costante url; rappresenta l'endpoint dell'API a cui verrà inviata la richiesta di POST
const url = 'https://api.rebrandly.com/v1/links';

// Seleziono l'elemento HTML con id = "input"; serve per leggere URL inserito dall'utente
// Salvo questa selezione in una variabile 
const inputField = document.querySelector('#input');

// Seleziono in pulsante con id = 'shorten'; serve per avviare l'operazione di abbreviazione 
const shortenButton = document.querySelector('#shorten');

// Seleziono l'elemento HTML destinato a contenere la risposta dell'API
const responseField = document.querySelector('#responseField');

// Dichiaro una arrow function che si occupa di effetuare la richiesta HTTP 
// Questa funzione, benche manchi il suffisso async, è comunque una operazione asincrona perchè utilizza l'operazione asincrona di fetch
const shortenUrl = () => {
  // Dichiaro una variabile in cui salvo il valore inserito dall'utente nel campo di input
  const urlToShorten = inputField.value; 
  // Creo un oggetto JS con la prorietà destination e il suo valore è il valore del campo di input
  // Infine converto l'oggetto in una stringa JSON 
  const data = JSON.stringify({destination:urlToShorten}); 
  // Avvio una richiesta HTTP asincrona tramite l'API fetch
  // La richiesta viene inviata all'endpoint definito nella costante url
  fetch(url, 
    // La proprietà method specifica che il tipo di richiesta HTTP è POST 
    {method: 'POST', 
    // La propeità header imposta che il corpo della richiesta è in fomrato JSON 
    // E fornisce la chiave di autenticazione dall'API 
    headers: {
    'Content-type': 'application/json',
    'apikey': apiKey}, 
    // Specifica il corpo della richiesta; contiene il JOSN con l'URL da abbreviare 
    body: data})
    // Ora concateniamo un then alla fine della fetch e tramite callback fuction 
    // Prende come parametro response
    .then((response)=>{
      // dentro questa funzione aggiungo un controllo sul parametro in input
      // .ok è una proprieta read-only; contiene un booleano che indica se la risposta ha avuto esito positivo (stato compreso tra 200 e 209) o meno
      // Se response è true quindi la promise è fulfilled
      if (response.ok){
        // Restituisco il corpo della richiesta formatatto in JSON 
        return response.json();
      }
      // Se la richiesta non è nadata a buon fine lancio un errore 
      throw new Error('Request failed!');
    // Aggiungo networkError come secondo parametro del then()
    // Aggiungendo questa seconda callback, mi salvaguardo in quei rari casi in cui dovessi gestire lo stato rejected della promise
    },(networkError)=>{

      /* Nella maggior parte dei casi (es: con Fetch, Promise o throw New Error()) 
      il parametro di callback di .catch() è un oggetto Error.
      Questo oggetto ha tipicamente delle proprietà principali: 
      {
        name: "TypeError",
        message: "Failed to fetch",
        stack: "TypeError: Failed to fetch at ..."
      }

      Quindi loggando in console solo networkError si vedra l'oggetto completo.
      E siccome l'output può cambiare a seconda dell'ambiente (browser, Node, DevTools)
      Potresti ottenere informazioni non sempre leggibili o coerenti. 
      Questo metodo è utile in fase di debug ma meno adatto a output controllati 

      Quindi perché usare il networkError.message? 
      Perchè è il modo per accedere al valore della proprietà message dell'oggetto Error
      !!!error.message è ciò che rappresenta il motivo dell’errore, non l’errore in sé!!!
      */
      // Stampo il messaggio di errore in console 
      console.log(networkError.message)
    })
    // concateno un altro .then() che prende un solo parametro
    .then((jsonResponse)=>{
      // Questa funzione è definita nel file helperFuctionPost.js
      // passo come arogmento il parametro 
      renderResponse(jsonResponse);
    })
}

// Dichiaro funzione che verra eseguita al click del pulsante 
// Riceve come parametro l'object event 
const displayShortUrl = (event) => {
  // Impedisce il ricaricamento della pagina al click del pulsante 
  event.preventDefault();
  // itero sull'elemento che contiene la risposta dell'API 
  // Mentre il responseFiled ha un primo filgio nodo all'intenrno dell'albero del DOM 
  while(responseField.firstChild){
    // Rimuovo il primo filgio nodo e lo restiuisco 
    responseField.removeChild(responseField.firstChild);
  }
  // Invoco la funzione per avviare il processo di abbrevizione 
  shortenUrl();
}

// Collego l'evento click del pulsante alla funzione displayShortUrl 
// Quindi l'utente clicca il pulsante: 
  // 1. viene bloccato il comportamento di default

  // 2. viene pulita la pagina

  // 3. viene inviata la richiesta API
shortenButton.addEventListener('click', displayShortUrl);



