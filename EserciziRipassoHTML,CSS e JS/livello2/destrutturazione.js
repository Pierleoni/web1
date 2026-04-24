const persona = {
    nome: "Mario", 
    cognome : "Rossi", 
    indirizzo: {
        citta: "Roma",
        provincia: "RM",
        residenza: "Piazza Mazzini 23A"
    },
    professione: "Bidello",
    stipendio: 1_200
}

// const esempio = document.querySelector(".myObj"); 

const {nome,cognome,indirizzo:{citta, provincia, residenza},professione, stipendio} = persona; 
document.querySelector(".output").innerHTML = `Nome: ${nome} <br>Cognome: ${cognome} <br> Citta di Residenza: ${citta} 
<br> Provincia: ${provincia} <br> Residenza: ${residenza} <br> Professione: ${professione} <br> Stipendio: ${stipendio}`