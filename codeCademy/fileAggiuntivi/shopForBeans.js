// Definisco funzione senza parametri 
const shopForBeans = () => {
        // Restituisce una promise con solo il parametro resolve (reject dichiarato ma non utilizzato)
        return new Promise((resolve, reject) => {
        // Array di stringhe
            const beanTypes = ['kidney', 'fava', 'pinto', 'black', 'garbanzo'];
            // Imposto l'esecuzione della promise dopo 1 secondo
            setTimeout(()=>{
                // Variabile in cui salvo il risultato della generazione di un numero casuale * la lunghezza dell'array; il tutto arrotondanto per un numero intero
                let randomIndex = Math.floor(Math.random() * beanTypes.length);

                // Variabile che serve per estrare l'indice casuale di un elemento casuale dell'array e ritornare l'elemento non il suo indice
                let beanType = beanTypes[randomIndex];
                // Stampo in output un template literal con l'elemento casuale dell'indice dell'array
                console.log(`2. I bought ${beanType} beans because they were on sale.`);
                // Cambio lo stato della promise da pending a fulfilled e restiruisco il valore casuale dell'indice
                resolve(beanType);
    }, 1000);
});
}


// Funzione che prende come parametro in input l'elemento casuale dell'array definito nella funzione sopra
let soakTheBeans = (beanType) => {
    // Restituisce una promise
    return new Promise((resolve, reject) => {
    // Stampa in console una stringa
    console.log('Time to soak the beans.');
    // Imposta il tempo di esecuzione della promise dopo un secondo 
    setTimeout(()=>{
        // Logga in console un template literal con il valore di parametro in input 
        console.log(`... The ${beanType} beans are softened.`);
        // Restituisce il valore risolto della promise come true 
        resolve(true);
    }, 1000);
  });
}

// Funzione che prende come paramtro in input un booleano
let cookTheBeans = (isSoftened) => {
    // Restituisce una promise con il solo parametro resolve
  return new Promise((resolve, reject) => {

    console.log('Time to cook the beans.');
    // Imposta l'esecuzione della promise dopo un secondo 
    setTimeout(()=>{
        // Se il parametro è true o ha valore truthy 
        if (isSoftened) {
        // stampa in console questa stringa
        console.log('... The beans are cooked!');
        // E restituisce il valore risolto della promise che da pending è diventata fulfilled
        resolve('\n\nDinner is served!');
      }
    }, 1000);
  });
}

export {soakTheBeans, cookTheBeans}
export default shopForBeans;

