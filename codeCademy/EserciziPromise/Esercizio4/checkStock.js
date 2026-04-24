
// Dichiaro funzione che prende come parametro il nome del prodotto
const checkStock = (itemName) =>{
    // Restituisce una promise con i parametri resolve e reject
    return new Promise((resolve, reject)=>{
        // Imposto l'esecuzione della promise in base alla funzione generateRandomDelay
        setTimeout(()=>{
            // Se la funzione stockOnSuccess è true 
            if (stockOnSuccess){
                // Cambio lo stato della promise da pending a fulfilled e stampo il template literal con il nome del prodotto
                console.log(`${itemName} è nello stock.`);
                // E ritorno true
                resolve(true); 
            }else{
                // Altrimenti lo stato della promise da pending diventa rejected 
                // Stampo il template literal con il nome del prodotto
                console.log(`${itemName} non è presente nello stock`);
                // Ritorno false 
                reject(false); 
            }
        }, generateRandomDelay())
    })
}

export {checkStock}
// Funzione che genera casualmente un numero da 0 a 2000(2 secondi) e lo arrotonda per un numero intero
function generateRandomDelay(){
    let random = Math.floor(Math.random() *2000); 
    return random
}

// Funzione che stabilisce la probabilita di successo o di reject della promise al 50%
// Se P(1>0.5) = 0.5 = 50%
function stockOnSuccess(){
    return (Math.random()>.5)
}