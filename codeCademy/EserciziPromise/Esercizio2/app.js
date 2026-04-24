import { fetchData } from "./fetchData.js";

const myData = {
    nome : "Mario",
    congome: "Mascetti",
    eta: 22, 
    luogo: {
        citta: {
            nome: "Paperopoli",
            via: "Piazza VattelaAPesca",
            numeroCivico: "22B",
            cap: "00165"
        }
    }
    
}


fetchData(myData).then((succesMsg)=>{
    console.log(succesMsg); 
})
.catch((errorMsg)=>{
    console.log(errorMsg)
})
