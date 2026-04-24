const url = "https://jsonplaceholder.typicode.com/posts/1"

let post = "";
/* 
JS è single thread
*/
// Questa è una chiamata asincrona perchè chiama un url HTTP 
// Una chiamata asincrona esce dal flusso del codice e rientra quando otteniamo il risultato 

fetch(url).then(response=>response.json()).then(ris=>
    {
        console.log("risulalto fetch",post)
        
        post=ris
    }
).catch(err=>console.log(err))

console.log("post",post)

// Il risultato di una chiamata asincrona non può essere lavorato nel codice sincrono 
// L'unico posto dove possiamo lavorare una chiamata asincrona e dopo il secondo then dentro la chiamata asincrona stessa
/* 
Non possiamo usare il risultato di una chiamata asincrona dentro il codice sincrono

La promise è una promessa che il risultato asincrono verra restituito 
*/

// Dai la fetch sull'url e aspetta finche non arriva il dato e lo metti in response
async function getPost(){
    const response = await fetch(url);
    // QUando la respone è caricata restituisce un json
    const ris = await response.json(); 
    console.log(ris)
    return ris // una funzione asincrona che ritorna un risultato ritorna una promise
}
// Le funzioni asincrone se hanno un ritorno e sempre una promise, come faccio a consumare il risultato di una promise? 
post = getPost();
// Per conusmarlo devo usare il codice consumatore ma dove va messo questo codice; nel then o con un await 
// Quindi anche se faccessimo il return di una promise tornerebbe una promise 
getPost().then(ris=>console.log(ris));
console.log("post", post)

