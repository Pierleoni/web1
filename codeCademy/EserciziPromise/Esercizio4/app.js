// import { users } from "../Esercizio3/app.js";
import { checkStock } from "./checkStock.js";

const onFulfill = (itemsArray)=>{
    console.log(`Tutti i prodotti sono nello stock`); 
    console.log(itemsArray);
}; 
const onReject = (rejectReason) =>{
    console.log("Alcuni prodotti non sono nello stock")
    console.log(rejectReason);
}; 

const checkItem1 = checkStock('Sunglasses'); 
const checkItem2 = checkStock("Bags"); 
const checkItem3 = checkStock("Towels")

Promise.all([checkItem1, checkItem2, checkItem3])
.then(onFulfill)
.catch(onReject)