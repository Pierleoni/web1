
import { users } from "./app.js";

// Dichiaro funzione che prende come parametro un array di oggetti
const getUser = (users)=>{
    // Restituisce una promise con i parametri resolve e reject
    return new Promise((resolve,reject)=>{
        // Imposto tramite setTimeout l'esecuzione della promise dopo un secondo
        setTimeout(()=>{
            // Itero sul parametro in input e restituisco un nuovo array di oggetti con solo le coppie chiave-valore id e nome
            // E salvo questo array in una variabile
            const result = users.map(user=>({
                id:user.id,
                nome:user.nome
            }));
            // Controllo: se la lunghezza dell'array è maggiore di 0
            if (result.length>0){
                // Cambio lo stato della promise da pending a fullfilled e restiuisco il nuovo array di oggetti 
                resolve(result)
            }else{
                // Altrimenti lo stato da pending e reject e restiusco la stringa "Error!"
                reject("Error!")
            }
        }, 1000)
    })
}

// Dichiaro funzione che prende in input l'id dell'oggetto users
const getOrders = (userId) =>{
    // Restituisce una promise
    return new Promise ((resolve, reject)=>{
        // Imposto l'esecuzione della promise dopo 1,5 secondi
        setTimeout(()=>{
            // Cerco nell'array users: 
            // per ogni elemento u.id se è uguale al parametro in input ritorna l'id dello users
            // E lo salvo in una variabile
            const user = users.find(u=>u.id === userId);
            // Se la variabile user è truthy 
            if (user){
            // Cambio lo stato della promise da pendig a fullfilled e restituisco l'array order del singolo utente associato a quell'id
            resolve(user.order)
        }else{
            // Altrimenti la promise da pending diventa reject e restituisco la stringa di errore
            reject("Non posso accedere alla lista di ordini!")
        }
        },1500)
        
    })
} 

export {getUser, getOrders}