/* 
==========================================
Introduzione alle richieste GET con Fetch
==========================================
Il primo tipo di richieste che affronteremo sono le GET utilizzando fetch().

La funzione fetch():

    !- Crea un oggetto di richiesta che contiene tutte le informazioni necessarie all’API.

    !- Invia quell’oggetto all’endpoint dell’API fornito.

    !- Restituisce una promise che, una volta risolta, 
        !produce un oggetto response, 
        !contenente lo stato della richiesta e le informazioni restituite dall’API.

Passo passo con il codice base

1. Chiamata a fetch
    !Si chiama la funzione fetch() passando come primo argomento una stringa URL, 
    !che rappresenta l’endpoint della richiesta:

```js
fetch('https://api-to-call.com/endpoint')
```

2. Gestione con .then()

    !Il metodo .then() viene concatenato a fetch().

    !Il primo argomento è una funzione callback che riceve come parametro la risposta della GET.

!.then() viene eseguito solo quando la promise di fetch() è stata risolta.

```js
.then(response => {
  if (response.ok) {
    return response.json(); // se non ci sono errori, restituisce i dati JSON
  } else {
    throw new Error('Request failed!'); // altrimenti genera un errore
  }
})
```

3. Gestione degli errori di rete

    ?Come secondo argomento di .then(), 
    ?si può passare un’altra arrow function che gestisce i network errors.

    Questa funzione prende un parametro, ad esempio networkError, 
    !e serve per loggare eventuali errori se l’endpoint non è raggiungibile (es. server offline).

.then(response => { ... }, networkError => {
  console.log(networkError);
});


Elaborazione della risposta JSON

Un secondo .then() può essere usato per lavorare con i dati JSON ottenuti dalla risposta:

.then(jsonResponse => {
  console.log(jsonResponse); // gestione dei dati come preferiamo
});


💡 Sintesi:

!fetch() crea e invia la richiesta.

!.then() gestisce la risposta quando la promise viene risolta.

!response.ok verifica se la richiesta è andata a buon fine.

!response.json() converte la risposta in JSON.

?Gli errori possono essere gestiti sia con throw sia con un secondo callback in .then().



Quindi in realta se ci pensiamo e come gestivamo le promise native ancora prima dell'async/await
Come le promise che scrivi con new Promise((resolve, reject) => { ... }), anche qui:

1. resolve → corrisponde al primo parametro della callback .then() (valore risolto)

2. reject → corrisponde al secondo parametro della callback .then() (errore della promise)

In alternativa, invece di usare il secondo parametro di .then(), puoi gestire tutti gli errori con un blocco try...catch se stai usando async/await, ottenendo la stessa logica in modo più leggibile.

Quindi 
1. fetch():
    !È la funzione che avvia la richiesta HTTP verso un endpoint (URL/URI).

!Restituisce una promise, 
quindi il suo risultato non è immediato, ma arriverà in futuro quando la risposta sarà disponibile.

2. Gestione della promise con .then()
    !- .then() permette di reagire quando la promise viene risolta (fulfilled).

    !- Il primo parametro della callback di .then() riceve il valore risolto, 
    cioè la risposta dall’endpoint (spesso convertita in JSON con response.json()).

Es: 
fetch(url)
  .then(response => {
    if (response.ok) return response.json(); 
    else throw new Error('Request failed!');
  })


Il secondo parametro della callback può essere usato per gestire lo stato rejected, 
cioè quando la promise fallisce (ad esempio problemi di rete).

```js
.then(response => { ... }, networkError => {
    console.log(networkError);
});
```


Sintesi pratica:

    !- fetch() = creazione e invio della richiesta

    !- .then() = gestione del valore risolto o degli errori della promise

Concetto identico alle promise native, solo che qui il valore risolto è la risposta dell’endpoint.

*/


/* 
===========================
Eseguire una richiesta GET
===========================
Nell’esercizio precedente abbiamo trattato il codice base 
per effettuare una richiesta GET utilizzando fetch() e .then(). 
In questo esercizio applicheremo quel codice per accedere alla Datamuse API 
e visualizzare le informazioni ottenute direttamente nel browser.

La Datamuse API è un motore di ricerca di parole pensato per sviluppatori. 
Può essere utilizzata nelle applicazioni per trovare parole che soddisfano determinati vincoli 
e che sono probabilmente coerenti in un determinato contesto.

Se la richiesta va a buon fine, 
riceveremo un array di parole che suonano come la parola inserita nel campo di input.

Durante l’esecuzione dei passaggi, potremmo incontrare degli errori. Questo perché talvolta un singolo passaggio è stato suddiviso in più fasi per facilitare la comprensione. Alla fine, non dovremmo avere errori.

Nota: puoi usare la scheda Console negli strumenti di sviluppo del browser (DevTools) per visualizzare l’output, inclusi eventuali errori prodotti dal codice.

Su Windows/Linux: premi Shift + CTRL + J

Su macOS: premi Option + ⌘ + J

Poi seleziona la scheda Console.
Per maggiori informazioni sugli strumenti DevTools, consulta il nostro articolo dedicato.

===============================
Gestione delle richieste di GET
===============================
Nell’esercizio precedente abbiamo chiamato la funzione fetch() 
per effettuare una richiesta GET all’endpoint della Datamuse API. 
Successivamente, abbiamo concatenato un metodo .then() e passato due funzioni callback come argomenti:

1. una per gestire la promise quando viene risolta

2. una per gestire eventuali errori di rete nel caso in cui 
    la promise venga rifiutata (rejected).

In questo esercizio concateneremo un altro .then(), che ci permetterà di manipolare la pagina web utilizzando le informazioni restituite dalla promise.
⚠️ Nota: se nel primo .then() viene restituito un errore, il secondo .then() non verrà eseguito.
*/


// Dichiaro variabile a cui assegno l'url fornitomi 
const url = "https://api.datamuse.com/words?sl="


// Selects page elements
// Queste variabili selezionano elementi html con attributi id associati ai selettori CSS definiti in styel.css
const inputField = document.querySelector('#input');
const submit = document.querySelector('#submit');
const responseField = document.querySelector('#responseField');

// funzione asincrona 
const getSuggestions = () => {
    // Dichiaro variabile wordQuery e gli assegno il valore del campo di input
    const wordQuery  = inputField.value 

    // Dichiaro un altra variabile a cui assengo il valore della stringa della variabile url concatenandola con wordQuery
    const endpoint = `${url}${wordQuery}`;
    fetch(endpoint, {cache: 'no-cache'})
    .then((response)=>{
        if(response.ok){
            return response.json()
        }
        throw new Error('Request failed!')
    }, (networkError)=>{console.log(networkError.message)})
    // Concateno un altro .then() dove gestisco solo il valore risolto 
    // Tramite callback prende in input un parametro e lo assegno come argomento della chiamata di renderRawResponse
    .then((jsonResponse)=>{
        // renderRawResponse(jsonResponse)
        renderResponse(jsonResponse);
    })


}

// Clears previous results and display results to webpage
const displaySuggestions = (event) => {
  event.preventDefault();
  while(responseField.firstChild){
    responseField.removeChild(responseField.firstChild);
  }
  getSuggestions();
};

submit.addEventListener('click', displaySuggestions);



