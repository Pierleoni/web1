
// Oggetto store
// In questo oggetto a sua volta sono annidati altri oggetti 
const store = {
  sunglasses: {
    inventory: 817, 
    cost: 9.99
  },
  pants: {
    inventory: 236, 
    cost: 7.99
  },
  bags: {
    inventory: 17, 
    cost: 12.99
  }
};

// console.log(store['bags']['cost']);

// Questa callback gestisce una promise per i prodotti (items) presenti nello store
// Prendo come parametro di input un array di oridini 
const checkedInventory = (order) => {
    // Ritorna una promise 
  return new Promise ((resolve, reject) => {
    // Usa il setTimeout per eseguire la promise in base alla funziome generateRandomDelay()
   setTimeout(()=> {  
    // accede alle chiavi delgi oggetti  annidati e li salva in una variabile
    const itemsArr = order.items; 
    console.log(itemsArr) 
    
    // itera sulla variabile itemsArr
    // per ogni item nello store, accede alla chiave degli oggetti annidati 
    // e dopodichè al valore della chiave inventory di ogni oggetti 
    // se il valore di invetory è maggiore o uguale al valore della quantita del item richiesto
    // allora il metodo every setta a true il risultato (solo se questa condizione è vera per tutti gli elmenti dell'array) e salva questo valore in una variabile 

    let inStock = itemsArr.every(item => store[item[0]].inventory >= item[1]);
    // se inStock = true 
    if (inStock){
        // inzializza la variaible total a 0
        let total = 0;  
        // Per ogni elemento contenuto nell'array 
        itemsArr.forEach(item => {
            // somma il prodotto tra la quantita richiesta dell'item e il costo di quell'item contenuto nello store, per il valore di total
            total += item[1] * store[item[0]].cost
        });
        // Stampa in console questo messaggio con il totale dell'ordine 
        console.log(`All of the items are in stock. The total cost of the order is ${total}.`);
        // Lo stato della promise da pending diventa fullfilled e restituisce l'array degli ordini e il totale di questi ordini
        resolve([order, total]);
    } else {
    // In caso contrario lo stato lo stato della promise diventa rejected e ritorna questo messaggio di fallimento 
        reject(`The order could not be completed because some items are sold out.`);
    }    
    //  il tutto viene eseguito da 0 a n secondi (v. generateRandomDelay)
}, generateRandomDelay());
 });
};

// Questa callback riceve come parametro un array con order come primo elemento e il totale dell'ordine come secondo elemento 
const processPayment = (responseArray) => {
    // In queste due variabili salva il primo elemento dell'array in input (alias order)
    const order = responseArray[0];
    // E il secondo elemento dell'array in input 
    const total = responseArray[1];
    // Ritorna una promise con i due parametri resolve e reject
  return new Promise ((resolve, reject) => {
    // Viene impostata la funzione setTimeout() che si esegue in base alla logia di generateRandomDelay(); 
   setTimeout(()=> {  
    // Salva in questo variabile la condizione seguente: 
    // Se il valore di giftcardBalance dell'oggetto order è maggiore uguale al totale restituisce true; senno false
    let hasEnoughMoney = order.giftcardBalance >= total;
   // For simplicity we've omited a lot of functionality
   // If we were making more realistic code, we would want to update the giftcardBalance and the inventory
    // Se il valore di hasEnoughMoney è true 
   if (hasEnoughMoney) {
        // Stampa in output questa stringa 
     console.log(`Payment processed with giftcard. Generating shipping label.`);
    //  Viene invocata la funzione che genera un numero intero casuale da 0 a 1000000
     let trackingNum = generateTrackingNumber();
    //  Lo stato della promise passa da pending a fullfilled e restituisce un array contenete l'array order come primo elemento 
    // e il numero intero generato randomicamente che rappresenta il numero di tracciamento del pacco 
     resolve([order, trackingNum]);
   } else {
    // In caso contrario lo stato della promise è rejected e viene restituita la stringa di failure
     reject(`Cannot process order: giftcard balance was insufficient.`);
   }
   
}, generateRandomDelay());
 });
};

// Questa funzione prende in input  un array di risposta composto nella formula
// [[nomeOrdine, quantitàOrdinata], numeroDiTracciamento ]
const shipOrder = (responseArray) => {
  // Salva il primo elemento dell'array (l'array annidato) nella variabile order
  const order = responseArray[0];

  // Salva il secondo elemento dell'elemento (il numero dell'ordine) nella variabile order
  const trackingNum = responseArray[1];
  //  Ritorna una Promise con i due parametri resolve e reject
  return new Promise ((resolve, reject) => {
    // Imposta la funzione setTimeout che esegue la promise in base alla funzione generateRandomDelay
    setTimeout(()=> {  
      // lo stato della promise da pending diventa fullfilled e restituisce il numero di tracciamento dell'ordine 
      resolve(`The order has been shipped. The tracking number is: ${trackingNum}.`);
}, generateRandomDelay());
  });
};


// This function generates a random number to serve as a "tracking number" on the shipping label. 
// In real life, this wouldn't be a random number
function generateTrackingNumber() {
  return Math.floor(Math.random() * 1000000);
}

// This function generates a random number to serve as a delay in a setTimeout() since real asynchronous operations take variable amounts of time
function generateRandomDelay() {
  return Math.floor(Math.random() * 2000);
}

export  {checkedInventory, processPayment, shipOrder};