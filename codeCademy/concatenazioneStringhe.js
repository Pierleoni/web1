/* 
================================
COncatenazione delle stringhe
================================

GLi operatori non sono solo per i numeri!
QUando un operatore + è usato per 2 stringhe, esso appende la stringa di destra con quella di sinistra 
console.log('hi' + 'ya'); // Prints 'hiya'
console.log('wo' + 'ah'); // Prints 'woah'
console.log('I love to ' + 'code.') // Prints 'I love to code.'

Questo processo di aggiungere una stringa a un’altra viene chiamato: concatenazione. 
Si noti che nel terzo esempio abbiamo incluso uno spazio alla fine della prima stringa. 
Il computer unirà le stringhe esattamente così come sono, 
quindi dobbiamo inserire manualmente lo spazio desiderato tra le due stringhe.


console.log('front ' + 'space'); // Prints 'front space'
console.log('back' + ' space'); // Prints 'back space'
console.log('no' + 'space'); // Prints 'nospace'
console.log('middle' + ' ' + 'space'); // Prints 'middle space'

Come con la matematica classica, possiamo combinare o concatenare le nostre operazioni per arrivare al risultato finale:
console.log('One' + ', ' + 'two' + ', ' + 'three!');  // Prints 'One, two, three!'

*/

// Concateniamo, nel console.log() statement, le stringe "Hello" e "World"
console.log("Hello" + "World")
// Ora ripetiamo questa operazione aggiungendo pero dello spazio tra le due stringhe 
console.log("Hello"+ " " + "World")