/* 
===============================
Richieste con Fetch API
===============================
Introduzione alle richieste GET asincrone

Nei prossimi esercizi applicheremo ciò che abbiamo imparato sul concatenamento delle Promise, 
semplificando il codice grazie alle funzionalità introdotte in ES8: async e await. 
Esatto, la parte più complessa l’hai già affrontata. 
Ora è il momento di rendere tutto più semplice.

La struttura di questa richiesta sarà leggermente diversa. 
Utilizzeremo le nuove keyword async e await, insieme alle istruzioni try e catch.

Osserva il diagramma sulla destra.

Ecco alcuni punti chiave da tenere a mente mentre analizziamo il codice:

?- La keyword async viene utilizzata per dichiarare una funzione 
    !asincrona che restituisce una Promise.

?- La keyword await può essere utilizzata solo all’interno di una funzione async. 
    !await sospende l’esecuzione del programma in attesa che una promise venga risolta.

?- In un’istruzione try...catch;
    !il codice all’interno del blocco try viene eseguito normalmente; in caso di eccezione, viene eseguito il codice nel blocco catch.

Studia la funzione asincrona getData() mostrata a destra per comprendere come una richiesta possa essere scritta utilizzando async e await.


====================================
Fare una Richiesta di GET asincrona
====================================
Nell’esercizio precedente abbiamo analizzato il codice di base (boilerplate) 
per effettuare una richiesta GET utilizzando async e await.

In questo esercizio applicheremo quel codice 
per ottenere i sostantivi che descrivono la parola inserita dall’utente, 
utilizzando l’API Datamuse(https://www.datamuse.com/api/).
*/
import { renderResponse } from "./asyncFetchget/helperFunction.js";
// Information to reach API
const url = 'https://api.datamuse.com/words?';
const queryParams = 'rel_jja=';

// Selecting page elements
const inputField = document.querySelector('#input');
const submit = document.querySelector('#submit');
const responseField = document.querySelector('#responseField');

//1. Creiamo una funzione asincrona getSuggestion
const getSuggestions = async () => {
  // 2. Dichiariamo variabile e assegniamogli inputField.value
  // In sostanza sto prendendo il valore del testo inserito nel campo di input dall'utente
  const wordQuery = inputField.value ; 
  // Dichiaro constante a cui assegno la concatenazione delle variabili url, queryParams e wordQuery
  // Questa variabile rappresenta l'endpoint dell'API
  const endpoint =url + queryParams + wordQuery; 
  // Gestisco la richiesta di GET all'interno di un blocco try...catch
  try{
    // Tramite await sospendo l'esecuzione del programma finche la promise restituita da fetch non viene risolta
    /* 
    La funzione fetch ha questa firma: 
    ```
    fetch(input, init)
    ```
    1. input → URL della richiesta (nel tuo caso endpoint).
    2. init → oggetto di configurazione opzionale.

    Nel secondo argomento puoi specificare:

      metodo (GET, POST, ecc.)
      
      - headers

      - body
      
      - modalità di cache
      
      - credenziali
      
      - ecc.
    Quindi il secondo argomento cache: 'no-cache' significa: 
    Non usare una risposta memorizzata nella cache, ma verifica sempre con il server.
    Ovvero: 
    Il borwser non si fida di eventuali dati già salvati 
    forza quindi una nuova richiesta al server ed evita risultati obsoleti.
    Perche usare questo init? 
    Le richieste GET, per loro natura, sono cacheabili.
    Quindi se si fanno più richieste con lo stesso URL, 
    il browser potrebbe: 
      - restituire una rsiposta salvata 
      - non contattare di nuovo il server 
    In questo esercizio 
      - l'utente può cambiare parola 
      - si vuole sempre dati agggiornati 
      - non si vuole che una risposta precedente venga riuilizzata 

      [!Note] Differenza tra no-cache e no-store
      >no-cache
      > - il browser può avere una copia
      > - ma deve sempre chiedere conferma al server
      
      >no-store
      >la risposta non viene mai salvata
      
      >più drastico
      >
      >Quindi nel codice si usa no-cache per: 
      > - garantire freschezza dei dati 
      > - senza penalizzare troppo le prestazioni 
    */
    const response = await fetch(endpoint, {cache: 'no-cache'});

    // Controllo: se il risultato della fetch è truthy (quindi true e il suo status code è nella famiglia dei 2xx)
    if (response.ok){
      // dichiaro costante in cui salvo una promise restituita come un JSON 
      // tramite await sospendo l'esecuzione del programma finchè la promise non è risolta 
      const jsonResponse = await response.json()
      // Invoco la funzione renderResponse(), definita in helperFunction.js
      renderResponse(jsonResponse); 
    }
    // Intercetta eventuali eccezioni generate durante l’esecuzione del blocco try 
  }catch(error){
    // Stampa in console le informazioni sull’errore intercettato
    console.log(error);
  }

}


// Clear previous results and display results to webpage
const displaySuggestions = (event) => {
  event.preventDefault();
  while(responseField.firstChild){
    responseField.removeChild(responseField.firstChild)
  }
  getSuggestions();
}

submit.addEventListener('click', displaySuggestions);
