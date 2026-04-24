
// Dichiaro funzione che prende come parametro un oggetto data
const fetchData = (data)=>{
    // Restituisce una promise con i parametri resolve e reject
    return new Promise((resolve, reject)=>{
        // Invoco la funzione di setTimeout che esegue la promise dopo 2 secondi
        setTimeout(()=>{

            // se il valore della funzione propSuccess è true 
            if (propSuccess){
                // aggiorno lo stato della promise da pending a fullfilled e restituisco il messaggio di successo
                resolve(`Fetch Data`)
            }else{
                // Altrimenti aggiorno lo stato della promise da reject a fullfilled e restituisco il messaggio di reject
                reject("Error: data not available")
            }
        },2000)
    })
}

export {fetchData}

// Questa funzione torna il 70% di probabilità che il numero generato sia maggiore di 0.3
/* 
La formula matematica è la seguente: 
P(numero>0.2)= 1−0.2 = 0.8

1. P: 
    - P è la funzione di probabilità
    - Prende in input un evento(una condizione che può essere vera o falsa) e
        restituisce un numero tra 0 e 1 che rappresenta la probabilità che quell'evento si verifichi

2. L’operando tra parentesi (numero>0.2):

    - Questo rappresenta l’evento di cui vogliamo calcolare la probabilità.

    - In questo caso l’evento è: “il numero generato da Math.random() sia maggiore di 0.3”.

3. Il calcolo 1−0.2:

Poiché i numeri generati sono uniformi nell’intervallo 
[0,1)
[0,1), la probabilità che un numero sia minore o uguale a 0.3 è 0.3.

La probabilità che sia maggiore di 0.2 è quindi il complemento: 1 − 0.3 = 0.7 = 70%.

In sintesi: 
    - P = funzione che misura quanto è probabile un evento.

    - L’argomento tra parentesi = evento stesso.

    - Il risultato = probabilità numerica di quell’evento.
*/
function propSuccess (){
    return (Math.random() >0.3)
}