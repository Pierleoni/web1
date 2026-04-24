# Introduzione alle richieste con ES6

Ti sei mai chiesto cosa succede dopo aver cliccato su un pulsante “Submit” in una pagina web? 
Ad esempio, quando invii delle informazioni, dove vanno a finire? Come vengono elaborate? La risposta a queste domande ruota attorno alle richieste HTTP.

Esistono molti tipi di richieste HTTP. Le quattro più utilizzate sono: 
1. GET, 
2. POST, 
3. PUT 
4. DELETE. 

In questa lezione ci concentreremo sulle richieste GET e POST.

Con una richiesta GET:
    **si recuperano (o si “ottengono”) informazioni da una fonte, solitamente un sito web.** 
Con una richiesta POST, invece: 
    **si inviano informazioni a una fonte che le elaborerà e restituirà una risposta.**

JavaScript utilizza un event loop per gestire le chiamate a funzioni asincrone. Quando un programma viene eseguito, le chiamate alle funzioni vengono aggiunte a uno stack. 
Le funzioni che effettuano richieste e devono attendere la risposta di un server vengono inviate a una coda separata. Una volta che lo stack si svuota, le funzioni presenti nella coda vengono eseguite.

Gli sviluppatori web sfruttano l’event loop per creare un’esperienza di navigazione più fluida, decidendo quando invocare le funzioni e come gestire gli eventi asincroni. 
Il funzionamento dell’event loop verrà approfondito nell’articolo Concurrency Model and Event Loop in JavaScript.

Per rendere più semplice la gestione degli eventi asincroni, in ES6 sono state introdotte le promise.

In questa lezione verrà spiegato come utilizzare fetch() e le promise per gestire le richieste HTTP, e successivamente come semplificarle utilizzando async e await.