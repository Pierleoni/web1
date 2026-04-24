// Estraggo l'elemento <input> tramite il suo id e lo salvo in una variabile 
const campoInput = document.getElementById("myInput"); 
// Estraggo l'elemento <button> tramite la sua classe e lo salvo in una variabile
const butt = document.querySelector(".anotherBtn");

// alla variabile butt aggiungo un event listener di tipo click 
// e tramite callback function
butt.addEventListener('click', ()=>{
    // Inizializzo costante a 5
    const soglia = 5;
    // Estraggo il valore del campo di input trimmando gli sapzi bianchi, sia a sinistra che a destra
    // E lo salvo in una variabile
    const testo = campoInput.value.trim(); 
    
    // Estraggo l'elemento dall'oggetto documento tramite la sua classe 
    const messaggioEsistente = document.querySelector(".messaggio");

    // Se la variabile è truthy quindi se esiste gia un elemento con la classe "messaggio"
    if (messaggioEsistente){
        // lo rimuovo 
        messaggioEsistente.remove(); 
    }
    // Creo un elemento <p> dall'oggetto document e lo assengo a una variabile 
    const paragrafo = document.createElement('p');
    // alla variabile paragrafo assegno una classe "messaggio"
    paragrafo.className = "messaggio"; 
    // Se la lunghezza del testo e minore della soglia impostata
    if(testo.length<soglia){
        // Scrivo nel paragrafo il messaggio di errore
        paragrafo.textContent = `Il testo inserito è più corto di ${soglia} caratteri` ; 
        // Imposto lo stile del messaggio di rosso 
        paragrafo.style.color = "red";  
    }else{
        // Altrimenti setto il contenuto del testo del paragrafo come il testo inserito nel campo di input
        paragrafo.textContent = testo; 
        // E imposto lo stile del paragrafo verde
        paragrafo.style.color = "green"
    }
    // Inserisco l'elemento <p> dopo l'elemento <input>; 
    // .after(): 
    // !inserisce uno o più nodi (o testo) subiot dopo un elemento nel DOM
    // !come fratello successivo, non come filgio(quello lo fa appendChild())
    campoInput.after(paragrafo)
})