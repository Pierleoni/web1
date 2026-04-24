
// Seleziono tramite querySelector gli id CSS btn e contatoreù
// e li salvo in due variabili 
const button = document.querySelector("#btn");
const paragrafo = document.querySelector("#contatore");

// Dichiaro variabile cont inizializzata a zero
// se la mettessi dentro la funzione questa variabile verrebe distrutta e ricreata ogni volta che l'utente clicca il pulsante
let cont = 0; 
// funzione di incremento della variabile contatore 
function increment(){
    // aggiorno la variabile cont di una unita ogni volta che l'utente clicca sul bottone
    cont++; 
    // accedo alla prorpieta textContent della variabile paragrafo; 
    // sostituisce tutto il testo contentuo nell'elemento
    paragrafo.textContent = "Il numero di click: " + cont

}

// Aggiungo un event listener di tipo click alla variabiabile bottone
// e come secondo parametro assengo a button la chiamata della funzione increment
// In questo modo ogni volta che premo il bottone richiamo la funzione e la variabile contatore si aggiorna
button.addEventListener("click", increment); 

