/*
=========================================== 
Introduzione alle richieste POST asincrone
===========================================

Ora che hai realizzato una richiesta GET asincrona, 
iniziamo a prendere confidenza con la richiesta POST asincrona.

Come abbiamo già visto, una richiesta POST richiede più informazioni. 
Osserva il diagramma sulla destra.

La struttura rimane la stessa di quella usata per la richiesta GET asincrona appena studiata: 
utilizziamo ancora i blocchi try e catch.
Tuttavia, nella chiamata a fetch(), 
dobbiamo ora includere un argomento aggiuntivo che contenga informazioni extra, 
come il metodo e il corpo della richiesta.

La proprietà method viene impostata a 'POST' per specificare il tipo di richiesta che stiamo effettuando.
Inoltre, dobbiamo includere la proprietà body, 
il cui valore è JSON.stringify({ id: 200 }), 
per inviare i dati al server nel formato JSON.

========================================
Eseguire una richiesta POST asincrona
========================================
Dal momento che abbiamo esaminato il codice di base per una richiesta POST asincrona, 
il passo successivo è integrare quella logica per effettuare una richiesta reale.

In questo esercizio sarà necessario recuperare la API key di 
Rebrandly per poter accedere alla Rebrandly API.

Successivamente, passeremo l’endpoint e 
l’oggetto di configurazione della richiesta al metodo fetch() 
per eseguire la richiesta POST.

Nota: se dovessi resettare l’esercizio in qualsiasi momento, 
sarà necessario incollare nuovamente la tua API key all’inizio del file.
*/

// information to reach API
const apiKey = 'b21ddf3cfbe74bafa802c092d8fa056a';
const url = 'https://api.rebrandly.com/v1/links';

// Some page elements
const inputField = document.querySelector('#input');
const shortenButton = document.querySelector('#shorten');
const responseField = document.querySelector('#responseField');

// Asynchronous functions
const shortenUrl = async () => {
	const urlToShorten = inputField.value;
  const data = JSON.stringify({destination: urlToShorten});
  try {
    const response = await fetch(
        // Passimao la variaibile url come primo parametro 
        url, {
			method: 'POST',
            body: data,
            // Come secondo parametro un oggetto headers con le seguenti proprietà
            headers :{
                'Content-type': 'application/json',
                'apikey': apiKey }
            }
    );
		if(response.ok){
      const jsonResponse = await response.json();
      renderResponse(jsonResponse);
    }
  } catch (error) {
    console.log(error);
  }
}

// Clear page and call Asynchronous functions
const displayShortUrl = (event) => {
  event.preventDefault();
  while(responseField.firstChild){
    responseField.removeChild(responseField.firstChild);
  }
  shortenUrl();
}

shortenButton.addEventListener('click', displayShortUrl);
