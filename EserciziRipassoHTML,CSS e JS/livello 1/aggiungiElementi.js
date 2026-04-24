
// Seleziono l'elemento con l'id inputText e lo salvo in una variabile  
const inserimento = document.getElementById("inputText");
// Seleziono l'elemento con id addBtn e lo salvo in una variabile 
const bottone = document.getElementById("addBtn");
// Seleziono l'elemento con id lista e lo salvo in una variabile
const lista = document.getElementById("lista");


// alla variabile button aggiungo un event listener di tipo click
// tramite arrow function definisco la funzione 
button.addEventListener('click', ()=>{
    // Prendo il valore del campo di input ed elimino gli sapzi vuoti sia a destra che a sinistra 
    const testo = inserimento.value.trim(); 
    // Se la variabile testo è una stringa vuota restiuisco null
    if (testo === "") return; 
    // Dall'oggetto document invoco la funzione per creare l'elemento li e salvo questa operazioni in una variabile 
    const element = document.createElement("li"); 
    // della variabile element accedo alla proprietà textContent; in questo modo sono sicuro che mi scrivera il testò
    // tra il tag li
    // Difatti assegno il textContent alla varaible testo; quindi ogni volta che l'utente dopo aver scritto nel campo di input preme il bottone di invio 
    // il testo che verrà scritto tra i tag li sarà quello scritto nel campo di input
    element.textContent = testo; 
    // Appendo l'elemento li alla elemento alla variabile lista che rappresenta un elemento ul nel document 
    lista.append(li); 
    // Ogni volta che viene appeso un nuovo elemento li svuoto il campo di input 
    inserimento.value = "";
});


