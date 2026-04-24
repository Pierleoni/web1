/* 
====================
Introduzione
====================
Spesso non ci rendiamo conto del numero di assunzioni che facciamo quando comunichiamo nella nostra lingua madre. 
Se ti dicessimo di “contare fino a tre”, 
ci aspetteremmo che tu dica i numeri “uno”, “due” e “tre”. 
Abbiamo dato per scontato che sapresti iniziare da “uno” e finire a “tre”. 
Con la programmazione, dobbiamo essere più espliciti nelle istruzioni al computer. 
Ecco come potremmo dire al computer di “contare fino a tre”:

for (let i = 1; i <= 3; i++) {
    console.log(i);
}


Quando parliamo con altre persone, 
condividiamo un vocabolario che fornisce modi rapidi per comunicare concetti complessi. 
Quando diciamo la parola “cuocere”, richiama alla mente una sottoroutine familiare—preriscaldare il forno, 
mettere qualcosa nel forno per un certo tempo e infine rimuoverlo. 
Questo ci permette di astrarre molti dettagli e comunicare concetti chiave in modo più conciso. 
Invece di elencare tutti quei dettagli, possiamo dire: 
“Abbiamo cucinato una torta” e trasmettere comunque tutto il significato.

In questa lezione, impareremo a usare “l’astrazione” nella programmazione scrivendo funzioni. 
Oltre a permetterci di riutilizzare il codice, le funzioni aiutano a rendere i programmi chiari e leggibili. 
Se incontri countToThree() in un programma, potresti rapidamente intuire cosa fa la funzione senza dover fermarti a leggere il corpo della funzione.

Impareremo anche un modo per aggiungere un altro livello di astrazione alla programmazione: 
le funzioni di ordine superiore. 
!Le funzioni di ordine superiore sono funzioni che accettano altre funzioni come argomenti e/o restituiscono funzioni come output. 
Questo ci permette di costruire astrazioni su altre astrazioni, proprio come “Abbiamo organizzato una festa di compleanno” è un’astrazione che può costruirsi sull’astrazione “Abbiamo fatto una torta”.

=======================
Funzioni come dati
=======================

Le funzioni in JavaScript si comportano come qualsiasi altro tipo di dato nel linguaggio: 
    !- possiamo assegnare funzioni a variabili e possiamo riassegnarle a nuove variabili.

Qui sotto abbiamo un nome di funzione incredibilmente lungo, 
che riduce la leggibilità del codice in cui viene usata.

Nota: se la sintassi della funzione qui sotto ti sembra poco familiare, visita la pagina della documentazione sulle arrow functions in ES6 per rinfrescare le tue conoscenze.

const announceThatIAmDoingImportantWork = () => {
    console.log("Sto facendo un lavoro molto importante!");
};


Immaginiamo che questa funzione faccia un lavoro importante e debba essere chiamata ripetutamente. 
!Per rinominare questa funzione senza modificare il codice sorgente, possiamo riassegnarla a una variabile con un nome più corto:

const busy = announceThatIAmDoingImportantWork;

busy(); // Questa chiamata alla funzione occupa pochissimo spazio!


!busy è una variabile che contiene un riferimento alla nostra funzione originale. 
!Se potessimo controllare l’indirizzo in memoria di busy e quello di announceThatIAmDoingImportantWork, entrambi punterebbero allo stesso luogo. 
La nostra nuova funzione busy() può essere invocata con le parentesi come se fosse il nome originale della funzione.

Nota come assegniamo announceThatIAmDoingImportantWork senza parentesi come valore della variabile busy. 
!Vogliamo assegnare la funzione stessa, non il valore che restituisce quando viene invocata.

In JavaScript, 
?le funzioni sono oggetti di prima classe. 
Ciò significa che, come altri oggetti, 
    !- le funzioni possono avere proprietà e metodi.

Essendo un tipo di oggetto, le funzioni hanno proprietà come .length e .name, e metodi come .toString(). Per saperne di più sui metodi e le proprietà delle funzioni, consulta la documentazione MDN.

Le funzioni sono speciali perché possiamo invocarle, 
ma possiamo comunque trattarle come qualsiasi altro tipo di dato. 
Adesso vediamo qualche esercizio pratico su questo concetto.
*/

const checkThatTwoPlusTwoEqualsFourAMillionTimes = () => {
  for(let i = 1; i <= 1000_000; i++) {
    if ( (2 + 2) != 4) {
        console.log('Something has gone very wrong :( ');
    }
  }
};

const isTwoPlusTwo = checkThatTwoPlusTwoEqualsFourAMillionTimes;

isTwoPlusTwo();
// Per accedere al nome originale della funzione 
console.log(isTwoPlusTwo.name);



/* 
================================
Funzioni come parametri
================================
Ricorda che un parametro è un segnaposto per i dati che vengono passati a una funzione. 
Poiché in JavaScript le funzioni possono comportarsi come qualsiasi altro tipo di dato, 
non dovrebbe sorprenderti che le funzioni possano accettare altre funzioni come parametri.

Una funzione di ordine superiore (higher-order function):
!è una funzione che accetta altre funzioni come parametri, oppure restituisce una funzione, o entrambe le cose. 
!Le funzioni che vengono passate come parametri si chiamano callback. 
!Le callback vengono invocate durante l’esecuzione della funzione di ordine superiore.

Quando invochiamo una higher-order function passando un’altra funzione come argomento, non invochiamo la funzione che stiamo passando. 
Se la invocassimo, passeremmo il suo valore di ritorno. 
Con le callback, invece, passiamo la funzione stessa, scrivendo il nome della funzione senza parentesi.

const higherOrderFunc = param => {
    param();
    return `I just invoked ${param.name} as a callback function!`
}

const anotherFunc = () => {
    return 'I\'m being invoked by the higher-order function!';
}

higherOrderFunc(anotherFunc);


Qui abbiamo scritto una funzione di ordine superiore, higherOrderFunc, che accetta un singolo parametro param.
All’interno del corpo, param viene invocato con le parentesi. 
Infine, la funzione restituisce una stringa che indica quale callback è stata passata.

Sotto la higher-order function abbiamo un’altra funzione, chiamata anotherFunc.
Successivamente invochiamo higherOrderFunc() passandole anotherFunc come argomento.



higherOrderFunc(() => {
    for (let i = 0; i <= 10; i++){
        console.log(i);
    }
});

In questo esempio invochiamo higherOrderFunc() con una funzione anonima (una funzione senza nome) che conta fino a 10.
Anche le funzioni anonime possono essere passate come argomenti!

*/

// Questa funzione aggiunge 2 a qualsiasi valore numerico gli viene passato
const addTwo = num => {
  return num + 2;
}

// higher-order function; controlla cosa fa la funzione addTwo
const checkConsistentOutput = (func, val) => {
    // Dichiariamo 2 variabili
    // La prima variabile salva il risultato della somma tra l'input val e 2 
    const checkA = val + 2; 

    // In questa variabile salvo la callback function e come arogmento gli passo val
    // func() è solo un riferimento a una funzione che devo passare come argomento nell momento della chiamata della funzione
    const checkB = func(val);

    // Controllo se il valore di checkA è uguale a checkB: 
    // Se è true stampo in console il risultato di checkB 
    // Se è false ritorno una stringa
    return checkA === checkB? (checkB): ('inconsistent results')
    
    // if (checkA === checkB){
    //     return checkB;
    // }else{
    //     return 'inconsistent results';
    // };
};

// Invoco la higher-order function 
    // Passo come argomenti della chiamata addTwo() e un qualsiasi numero
console.log(checkConsistentOutput(addTwo, 10));

/* 
=======================
L'utilitta delle HOF
=======================
Le higher-order functions (HOF) in JavaScript diventano utili in tutti i casi in cui hai bisogno di:

1. Astrarre un comportamento ripetitivo

!Quando parti sempre da uno stesso schema logico, ma vuoi personalizzare cosa fare in un punto preciso.

Esempi concreti:

✔ Esempio: eseguire un’operazione su ogni elemento di un array

Array.prototype.map(), filter(), reduce() sono tutte HOF.

const numbers = [1, 2, 3];

const doubled = numbers.map(n => n * 2); 


map non sa cosa significhi “doppiare un numero”.
Ti chiede una funzione callback che descrive l’operazione da applicare.

2. Evitare duplicazioni

Quando hai molti pezzi di codice simili e vuoi eliminare ripetizioni.

✔ Esempio: gestire errori in modo generico
function tryCatch(func) {
    try {
        func();
    } catch (e) {
        console.error("Errore:", e.message);
    }
}

tryCatch(() => {
    throw new Error("Boom");
});


La parte “try/catch” è riutilizzabile.
La parte variabile — cosa fare dentro — la passi tu come callback.

3. Ritardare l’esecuzione di una funzione

Ovvero decidere quando farla partire, non solo cosa fa.

Esempi classici:

✔ setTimeout:
setTimeout(() => console.log("Hello"), 1000);

✔ addEventListener:
button.addEventListener('click', () => {
    console.log('clicked');
});


Qui la callback viene eseguita solo quando serve.

4. Creare funzioni configurabili (funzioni factory)

Quando vuoi generare funzioni nuove a partire da una base.

✔ Esempio
function multiplier(factor) {
    return n => n * factor;
}

const double = multiplier(2);
console.log(double(10)); // 20


Hai una “fabbrica” di funzioni.

5. Programmazione funzionale

Le HOF sono fondamentali se vuoi scrivere codice:

più modulare

più leggibile

più facile da testare

Esempio: combinare trasformazioni su dati:

numbers
  .filter(n => n % 2 === 0)
  .map(n => n * 10)
  .reduce((a, b) => a + b);

In sintesi

Le HOF sono utili quando:

devi ripetere una struttura ma vuoi cambiare piccoli dettagli

devi passare una funzione come valore (ritardare esecuzione, eventi, timeouts)

vuoi combinare trasformazioni su dati (map/filter/reduce)

vuoi creare funzioni personalizzate con "configurazioni"

Sono uno strumento avanzato per rendere il codice:

✔ più pulito
✔ più riutilizzabile
✔ più astratto
✔ più elegante

*/