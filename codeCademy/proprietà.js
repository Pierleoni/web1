/* 
==========
Proprietà
===========
Quando introduciamo un nuovo dato in un programma JavaScript, il browser lo salva come un’istanza del relativo tipo di dato. 
Tutti i tipi di dato dispongono di proprietà specifiche che vengono ereditate da ciascuna istanza. 
Ad esempio, ogni istanza di stringa possiede una proprietà chiamata `length`: 
    - memorizza il numero di caratteri presenti in quella stringa. 
    Possiamo recuperare il valore di una proprietà aggiungendo alla stringa un punto seguito dal nome della proprietà(dot notation).

Es: 
console.log('Hello'.length); // Prints 5

!. è un altro operatore! Viene chiamato operatore punto (dot operator).

Nell’esempio precedente, il valore contenuto nella proprietà length viene recuperato dall’istanza della stringa 'Hello'. 
Il programma stampa 5 nella console perché Hello contiene cinque caratteri.
*/

// Usiamo la proprietà lenght per loggare il numeri di caratteri della stringa 'Teaching the world how to code' in console
console.log('Teaching the world how to code'.length)
