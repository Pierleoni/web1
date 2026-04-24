
// Oggetto inventory
const inventory = {
  sunglasses: 1900,
  pants: 1088,
  bags: 1344
};

// callback funtion che prende come parametro un array di ordini  
// Nella forma ['nomeArticolo', quantità]

const checkInventory = (order) => {
    // Restituisce una promise che prende in input i parametri resolve e reject
  return new Promise((resolve, reject) => {
    // Uso la funzione setTimeout che viene eseguito dopo 1 secondo 
    setTimeout(() => {
        // Itero su ciascun elemento nell'array order 
        // tramite il metodo .every(); viene restituito true solo se tutti gli elmenti dell'array soddisfano la condizione
        // per ogni elemento prensente nell'array order; accedo al nome dell'articolo nell'oggetto inventory
        // se la quantita disponibile dell'elemento in invetory è maggiore o uguale alla quantita richiesta
        // viene restitutito true e salvo il risultato nella variaibile inStock
      let inStock = order.every(item => inventory[item[0]] >= item[1]);
        // Se inStock è true 
      if (inStock) {
        // viene impostato lo stato della promise come fullfilled con il valore del messaggio di successo
        resolve(`Thank you. Your order was successful.`);
      } else {
        // Altrimenti se almeno un articolo è minore  alla quantita richiesta; inStock = false
        // e viene impostato lo stato della promise come reject con il valore del messaggio di fallimento
        reject(`We're sorry. Your order could not be completed because some items are sold out.`);
      }
    }, 1000);
  })
};

export  {checkInventory};