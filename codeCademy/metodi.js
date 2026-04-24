/* 
================
Metodi
================
Riprendendo quanto detto in `proprietà.js` ricordiamoci che i metodi sono azioni che possiamo eseguire. 
I tipi di dato hanno a disposizione metodi specifici che ci permettono di gestire le istanze di quel tipo di dato. 
JavaScript fornisce diversi metodi per le stringhe.

Possiamo chiamare, o utilizzare, questi metodi aggiungendo all’istanza:

!1. un punto (l’operatore punto)

!2. il nome del metodo

!3. parentesi tonde di apertura e chiusura

?Esempio: 'example string'.methodName()

Ti sembra familiare questa sintassi? 
!Quando utilizziamo console.log(), stiamo chiamando il metodo .log() sull’oggetto console. 
Vediamo ora console.log() e alcuni veri metodi delle stringhe in azione!

console.log('hello'.toUpperCase()); // Prints 'HELLO'
console.log('Hey'.startsWith('H')); // Prints true

Esaminiamo ciascuna delle righe sopra:

- Nella prima riga, viene chiamato il metodo `.toUpperCase()` sull’istanza della stringa 'hello'. 
    Il risultato viene stampato nella console. 
    Questo metodo restituisce una stringa con tutte le lettere maiuscole: 'HELLO'.

Nella seconda riga, viene chiamato il metodo `.startsWith()` sull’istanza della stringa 'Hey'. 
    Questo metodo accetta anche il carattere 'H' come input, o argomento, tra le parentesi. 
    Poiché la stringa 'Hey' inizia effettivamente con la lettera 'H', il metodo restituisce il booleano true.

Una lista dei metodi integrati per le stringhe può essere trovata nella documentazione di JavaScript. Gli sviluppatori utilizzano la documentazione come strumento di riferimento, poiché descrive le parole chiave, i metodi e la sintassi di JavaScript.

*/

// Utilizziamo .toUpperCase() per loggare la stringa 'CodeCademy' nella console in lettere maiuscole
console.log('Codecademy'.toUpperCase())

// Ora usiamo il metodo .trim() per trimmare lo spazio bianco nella stringa "Remove whitespace"
console.log('    Remove whitespace   '.trim());