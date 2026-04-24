/*
this is the brainstormDinner function. 
It's a little silly. 
It returns a promise that uses a series of setTimeout() functions to simulate a time-consuming asynchronous action. 
It's a good example of "callback hell" or "the pyramid of doom," 
two ways people describe how confusing a bunch of nested callback functions can become.
*/

// Definisco funzione senza parametri in input
const brainstormDinner = () => {
  // Restetuisce una promise con i due parametri resolve e reject (non utilizzato)
  return new Promise((resolve, reject) => {
    // faccio il log di questa stringa
    console.log(`I have to decide what's for dinner...`)
    // Imposto una serie di setTimeout che si eseguono tutti dopo un secondo in sequenza e stampono le varie stringhe
    setTimeout(() => {
      console.log('Should I make salad...?');
      setTimeout(() => {
        console.log('Should I make ramen...?');
        setTimeout(() => {
          console.log('Should I make eggs...?');
          setTimeout(() => {
            // Solo l'ultimo setTimeout restiuisce il valore resolved dello stato fulfilled della promise
            console.log('Should I make chicken...?');
            resolve('beans');
          }, 1000);
        }, 1000);
      }, 1000);
    }, 1000);
});
};

export default brainstormDinner;