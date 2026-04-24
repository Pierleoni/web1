// Dichiaro un oggetto con 3 proprietà
const myObj = {
    marca: "Fiat", 
    tipo: "Panda",
    anno: 1990
}

// prendo l'elemento con la classe myObj e lo salvo in una variabile 
const contenitore = document.querySelector(".myObj");
// Creo un nuovo elememto <p></p> e lo salvo in una variabile.
const nuovoParagrafo = document.createElement('p'); 
// dalla variabile accedo alla proprietà innerHTML che setta o ritorna il contentuto HTML di un elemento 
// quindi uso un template literal per visualizzare i valori delle proprietà del oggetto
nuovoParagrafo.innerHTML =`Modello: ${myObj.marca} ${myObj.tipo}(${myObj.anno})`;
// appendo il nodo figlio nuovoParagrafo al nodo genitore
contenitore.appendChild(nuovoParagrafo); 