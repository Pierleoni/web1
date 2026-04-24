// Importo le funzioni da user.js

import { getOrders, getUser} from "./user.js"


// Dichiaro oggetto users
// con proprietà : 
// id: int, nome: string, order: array[Object(string, int)]

const users = [
    {
        id: 1,
        nome: "Carlo",
        order: [ {item: 'Sunglasses', qty: 2}, {item: 'Bags', qty: 1} ],
    },
    {
        id: 2, 
        nome: "Piero",
        order: [{item: 'Shovel', qty: 4}, {item: 'rope', qty: 3}, {item: "Scotch", qty: 6}]
    },
    {
        id: 3, 
        nome: "Giovanna",
        order: [{item: "Plastic Bag", qty:3},{item: "Book", qty: 2},{item: "CD", qty: 1},{item: "Makeup", qty: 4}]
    }
]
// Esporto users
export {users}
// Invoco la funzione getUser e gli passo l'oggetto users come argomento 
getUser(users)
// dopo richiamo il metodo then e tramite arrow function gli passo il parametro successMsg e lo stampo
// Quindi stampa il messaggio di successo se la promise è fulfilled
.then((successMsg)=>console.log(successMsg))
// invoco lo statement catch per gestire lo stato di reject che stampa il la ragione di rifiuto 
.catch((eMsg)=>console.log(eMsg)); 
/* 
getUser(users)
.then(console.log).catch(console.log); 
*/
// Invoco la funzione getOrders che ritorna l'array di ordini dell'utente dato il suo id 
// Difatti come argomento acceddo al primo elemento dell'array users e accedo al valore della chiave id
getOrders(users[0].id)
// richiamo il metodo then e tramite callback runna il messaggio di successo se la promise è fulfilled
.then((successMsg)=>{
    console.log(successMsg);
})
// Richiamo il metodo .catch() che gestisce il messaggio di reject se la promise da pendig diventa reject e stampa il messaggio
.catch((errorMsg)=>{
    console.log(errorMsg);
});