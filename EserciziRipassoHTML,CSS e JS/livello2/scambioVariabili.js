// Dichiaro array di array
let arr = [[1,2,3], ["A","B","C"]]; 

const swap = document.querySelector(".swap")
// Uso la destrutturazione ed estraggo i due array annidati in arr
let [a,b] = arr; 
// Setto il contenuto del HTML dentro la variabile swap
swap.innerHTML = `La variabile 'a' prima dello swap: ${a} 
<br> La variabile 'b' prima dello swap: ${b}` 


// Estraggo l'elemento associato all'attributo con la classe btn-swap dall'oggetto document e lo salvo in una variabile
const swapButton = document.querySelector(".btn-swap");
// Aggiungo a questa variabile un event listener di tipo click e tramite arrow function
swapButton.addEventListener("click", ()=>{
    // Creo un nuovo elemento p e lo salvo in una variabile
    const newParagraph = document.createElement("p");
    // inverto i valori delle due variabili 
    [a,b] = [b,a]; 
    // Setto il contenuto di questo elemento 
    newParagraph.innerHTML = `La variabile 'a' dopo lo swap: ${a} 
    <br> La variabile 'b' dopo lo swap: ${b}`
    // e al click del pulsante lo renderizzo come nodo fratello subito dopo il nodo button
    swapButton.after(newParagraph)
})

