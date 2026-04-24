// This function returns true 50% of the time.
let randomSuccess = () => {
    let num = Math.random();
    if (num < .5 ){
        return true;
    } else {
        return false;
    }
};

// This function returns a promise that resolves half of the time and rejects half of the time
// Dichiara funzione senza parametri 
let cookBeanSouffle = () => {
    // Restituisce una  promise 
    return new Promise((resolve, reject) => {
    console.log('Fingers crossed... Putting the Bean Souffle in the oven');
    // Imposta l'esecuzione della promise dopo un secondo 
    setTimeout(()=>{
        // salva nella variabile la chiamata della funzione randomSuccess()
        let success = randomSuccess();
        // Se success è true 
        if(success){
            // Lo stato della promise da pending diventa fulfilled e viene restituito il valore risolto della promise 
        resolve('Bean Souffle');
        } else {
            // Altrimenti lo stato della promise da pendig passa a rejected e viene restituito la stringa 
        reject('Dinner is ruined!');
        }
    }, 1000);
    });
};

export {cookBeanSouffle}