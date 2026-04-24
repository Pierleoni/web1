
//prendo dall'oggetto documento l'elemento con id myModal e lo salvo in una variaibile
const modal = document.getElementById("myModal");

// Prendo il bottone cpn id 'myBtn'
const btn = document.getElementById("myBtn");

// Prendo l'elemento span che chiude la modale 
const span = document.getElementsByClassName("close")[0];

// When the user clicks on the button, open the modal
btn.onclick = function() {
    modal.style.display = "block";
}

// When the user clicks on <span> (x), close the modal
span.onclick = function() {
    modal.style.display = "none";
}

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
} 