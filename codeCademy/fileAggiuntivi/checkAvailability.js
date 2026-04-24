// Questo file è un modulo per spiegare il Promise.all()

// Dichiaro funzione che prende come parametri il nome dell'item e il nome del distributore
const checkAvailability = (itemName, distributorName) => {
    // Stampa in console un template literal con il nome dell'item e il nome del distributore
    console.log(`Checking availability of ${itemName} at ${distributorName}...`);
    // Restituisce una promise con con i parametri resolve e reject
    return new Promise((resolve, reject) => {
        // Imposta la funzione setTimeout che esegue la promise dopo un secondo

        setTimeout(() => {
            // Controlla se la funzione restockSuccess è true 
            if (restockSuccess()) {
                // Stampa in console il template literal con il nome dell'item e il nome del distributore
                console.log(`${itemName} are in stock at ${distributorName}`)
                // Lo stato della promise da pending diventa fullfilled e restituisce il nome del prodotto
                resolve(itemName);

            } else {
                // Altrimenti lo stato da pending diventa rejected e restituisce un template literal
                reject(`Error: ${itemName} is unavailable from ${distributorName} at this time.`);
            }
        }, 1000);
    });
};

module.exports = { checkAvailability };

// Questa funzione ritorna true all 80% delle volte
// Viene utilizzata per simulare una richiesta al distributore che ha successo con questa frequenza 
// Math.random() restituisce un numero float casuale tra 0 (incluso) e 1 (escluso).
function restockSuccess() {
    // Restituisce un booleano: 
    // true se il numero casuale è maggiore di 0.2
    // false se il numero casuale è maggiore o uguale a 0.2
    return (Math.random() > .2);
}