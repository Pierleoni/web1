
/* 
======================
Il For Loop
======================
Invece di scrivere ripetutamente lo stesso codice, i loop ci permettono di indicare al computer di ripetere autonomamente un determinato blocco di codice. Un modo per fornire tali istruzioni è utilizzare un ciclo for.

Il tipico ciclo for include una variabile iteratore che di solito appare in tutte e tre le espressioni. 
La variabile iteratore viene inizializzata, verificata rispetto alla condizione di arresto e aggiornata a ogni iterazione del ciclo. 
Le variabili iteratore possono avere qualsiasi nome, ma è buona pratica utilizzare un nome descrittivo.

Un ciclo for contiene tre espressioni, separate da ';' all'interno delle parentesi tonde:

    - un’inizializzazione;
        che avvia il ciclo e può essere usata per dichiarare la variabile iteratore;

    - una condizione di arresto;
        cioè la condizione valutata sull’iteratore: se risulta vera, il blocco di codice viene eseguito; se risulta falsa, il ciclo termina;

    - un’istruzione di iterazione; 
        che aggiorna il valore dell’iteratore a ogni ciclo.

La sintassi del ciclo for è la seguente:
for (let counter = 0; counter < 4; counter++) {
  console.log(counter);
}
In questo esempio, l’output sarebbe:
0
1
2
3
Analizziamo l’esempio nel dettaglio:

    - L’inizializzazione è let counter = 0, 
        quindi il ciclo inizierà da 0.

    - La condizione di arresto è counter < 4, 
        il che significa che il ciclo continuerà finché counter è minore di 4.

    - L’istruzione di iterazione è counter++. 
        Ciò implica che, dopo ogni iterazione, il valore di counter aumenterà di 1.
        Alla prima iterazione varrà 0, alla seconda 1, e così via.

    - Il blocco di codice all’interno delle parentesi graffe, console.log(counter), verrà eseguito finché la condizione rimarrà vera. 
        La condizione diventerà falsa quando counter sarà maggiore o uguale a 4 — il momento in cui la condizione diventa falsa è talvolta chiamato condizione di stop.

Questo ciclo for permette di scrivere 0, 1, 2 e 3 in modo programmatico.
*/

for (let i = 5; i<=10; i++){
    console.log(i);
}

/* 
=======================
Il reversing dei loop
========================
Che cosa accade se desideriamo che il ciclo for stampi 3, 2, 1 e infine 0? 
Con semplici modifiche alle espressioni, possiamo far sì che il nostro ciclo venga eseguito all’indietro.

Per eseguire un ciclo for all’indietro, è necessario:

    !- Impostare la variabile iteratore al valore più alto desiderato nell’espressione di inizializzazione.

    !- Definire la condizione di arresto affinché l’iteratore sia minore del valore minimo desiderato.

    !- Fare in modo che, dopo ogni iterazione, l’iteratore decresca a intervalli regolari.

Quando si scrivono o si modificano cicli, esiste la possibilità di ottenere il temuto ciclo infinito, che di fatto blocca l’esecuzione del programma. 
Questo accade quando la condizione di arresto non viene mai soddisfatta, causando un’esecuzione continua del ciclo e impedendo al resto del programma di procedere.

Per uscire da un ciclo infinito durante un esercizio, 
è sufficiente aggiornare la pagina; poi è necessario correggere il codice del ciclo prima di eseguirlo nuovamente.
*/
// Devo fare in modo che questo ciclo stampi da 3 fino a 0
for (let counter = 3; counter >=0; counter--){
    // console.log()
    console.log(counter);
}


/* 
=======================
Looping sugli array
=======================
I cicli for sono molto utili per iterare su strutture dati. 
Ad esempio, possiamo utilizzare un ciclo for per eseguire la stessa operazione su ogni elemento di un array.
Gli array contengono elenchi di dati, come nomi di clienti o informazioni sui prodotti. 
Immaginiamo di possedere un negozio e di voler aumentare il prezzo di ogni prodotto nel catalogo: 
    sarebbe necessario molto codice ripetitivo, ma utilizzando un ciclo for per iterare sull’array potremmo svolgere questo compito con facilità.

Per scorrere ogni elemento di un array, un ciclo for deve utilizzare la proprietà 
.length() dell’array nella sua condizione.

Osservi l’esempio seguente per capire come i cicli for iterano sugli array:

const animals = ['Grizzly Bear', 'Sloth', 'Sea Lion'];
for (let i = 0; i < animals.length; i++){
  console.log(animals[i]);
}


Questo esempio produrrà il seguente output:

Grizzly Bear
Sloth
Sea Lion


Nel ciclo sopra, abbiamo chiamato la nostra variabile iteratrice i. 
Questo è un nome comunemente utilizzato nei cicli; 
quando usiamo i per iterare sugli array, possiamo considerarlo come un'abbreviazione della parola index.
La nostra condizione di arresto verifica che i sia minore di animals.length. 
Ricordi che gli array iniziano l’indicizzazione da zero: 
    l’indice dell’ultimo elemento è pari alla lunghezza dell’array meno 1. 
Se provassimo ad accedere a un elemento con indice pari a animals.length, avremmo superato l’ultimo elemento!

Grazie ai cicli for, risulta più semplice lavorare con gli elementi contenuti negli array.

*/
const vacationSpots = ["Barcellona", "London", "Fiume"]; 
// console.log(vacationSpots[0]);
// console.log(vacationSpots[1]);
// console.log(vacationSpots[2]);

for (let i= 0; i<vacationSpots.length; i++ ){
    console.log(`I would love to visit ${vacationSpots[i]}`);
};


/* 
====================
Loop annidati
=====================
Quando un ciclo viene eseguito all’interno di un altro ciclo, 
parliamo di ciclo annidato (nested loop). 
Un caso d’uso comune dei cicli annidati è il confronto degli elementi presenti in due array. 
Per ogni iterazione del ciclo esterno, il ciclo interno verrà eseguito completamente.

Si osservi il seguente esempio di ciclo annidato:

const arrayA = [6, 19, 20];
const arrayB = [19, 81, 2];
for (let i = 0; i < arrayA.length; i++) {
    for (let j = 0; j < arrayB.length; j++) {
        if (arrayA[i] === arrayB[j]) {
            console.log('Both arrays have the number: ' + arrayB[j]);
    }
    }
}


Vediamo cosa accade in questo ciclo annidato.
Per ogni elemento del ciclo esterno, 
cioè per ogni valore contenuto in arrayA, 
il ciclo interno viene eseguito completamente confrontando l’elemento corrente dell’array esterno (arrayA[i]) 
con ciascun elemento dell’array interno (arrayB[j]). 
Quando viene trovato un valore corrispondente, il programma stampa un messaggio nella console.
*/

const bobsFollowers = ["Ariel", "Maria", "Mario", "Terenzio"]; 
const tinasFollowers = ["Ariel", "Giordano", "Terenzio"]; 
const mutualFollowers = []; 

for (let i = 0; i<bobsFollowers.length; i++){
    for (let j = 0; j<tinasFollowers.length; j++){
        if (bobsFollowers[i]===tinasFollowers[j]){
            mutualFollowers.push(bobsFollowers[i]);
            console.log(mutualFollowers)
        }
    }
};

console.log(mutualFollowers)



/* 
=====================
While loop
=====================
Ora esamineremo un tipo diverso di ciclo: il ciclo while. 
Per iniziare, convertiamo un ciclo for in un ciclo while:
/ Un ciclo for che stampa 1, 2 e 3
for (let counterOne = 1; counterOne < 4; counterOne++){
  console.log(counterOne);
}

/ Un ciclo while che stampa 1, 2 e 3
let counterTwo = 1;
while (counterTwo < 4) {
  console.log(counterTwo);
  counterTwo++;
}

Analizziamo ciò che accade nella sintassi del ciclo while:

    - La variabile counterTwo viene dichiarata prima del ciclo. 
        Essendo nello scope globale, può essere utilizzata all’interno del ciclo while.

    - Avviamo il ciclo con la parola chiave while, 
        seguita dalla condizione di arresto, o condizione di test. 
        Tale condizione viene valutata prima di ogni iterazione del ciclo. 
        Finché la condizione risulta vera, il blocco di codice continuerà a essere eseguito. 
        Quando diventa falsa, il ciclo si interrompe.

All’interno del blocco troviamo il codice del ciclo, che stampa counterTwo nella console e poi incrementa counterTwo.

Cosa accadrebbe se non incrementassimo counterTwo all’interno del blocco? In tal caso, counterTwo manterrebbe sempre il valore iniziale, 1. Di conseguenza, la condizione di test counterTwo < 4 risulterebbe sempre vera e il ciclo non terminerebbe mai. Questo causerebbe un ciclo infinito, una situazione che dobbiamo sempre evitare. I cicli infiniti possono consumare tutta la potenza di calcolo del computer, arrivando persino a bloccare la macchina.

Potresti chiederti quando utilizzare un ciclo while. 
!!La sintassi di un ciclo while è ideale quando non sappiamo in anticipo quante volte il ciclo dovrà essere eseguito. 
Pensiamo al mangiare come a un ciclo while: 
    quando inizi a prendere dei morsi, non conosci il numero esatto necessario per essere sazio; mangi finché hai fame. 
In situazioni in cui desideriamo che un ciclo venga eseguito un numero indeterminato di volte, i cicli while rappresentano la scelta migliore.
*/
const cards = ['diamond', 'spade', 'heart', 'club'];
let currentCard;  
while (currentCard!=='spade'){
    currentCard = cards[Math.floor(Math.random() * 4)];
    console.log(currentCard);

}


/* 
=========================
Do...while statements
=========================
In alcuni casi, desideriamo che un blocco di codice venga eseguito almeno una volta e che successivamente continui a ripetersi in base a una condizione specifica, 
verificata dopo la prima esecuzione. 
Questo è esattamente il comportamento offerto dall’istruzione do...while.

Un’istruzione do...while:
    !indica al programma di eseguire un compito una prima volta e poi continuare a ripeterlo finché una determinata condizione risulta vera. 


La sintassi è la seguente:

let countString = '';
let i = 0;

do {
    countString = countString + i;
    i++;
} while (i < 5);

console.log(countString);


In questo esempio, 
    il blocco di codice modifica la variabile countString concatenandovi la versione testuale della variabile i.
    Per prima cosa, il blocco dopo la parola chiave do viene eseguito una volta. 
    Successivamente, la condizione viene valutata. 
    Se risulta vera, il blocco viene eseguito nuovamente. 
    Il ciclo termina quando la condizione diventa falsa.

È importante notare che i cicli while e do...while non sono equivalenti. 
A differenza del ciclo while, il ciclo do...while:
    !verrà eseguito almeno una volta, indipendentemente dal valore della condizione.

const firstMessage = 'I will print!';
const secondMessage = 'I will not print!'; 

/ Ciclo do...while con condizione finale che risulta falsa
do {
 console.log(firstMessage)
} while (true === false);

/ Ciclo while con condizione iniziale falsa
while (true === false){
  console.log(secondMessage)
};


Come si può osservare, nel primo caso firstMessage viene stampato una volta, 
mentre nel secondo caso il ciclo while non viene eseguito affatto poiché la condizione è già falsa al primo controllo.



*/

let cupsOfSugarNeeded = 6; 
let cupsAdded = 0; 

do{
    cupsAdded++
    console.log(cupsAdded)
}while (cupsAdded<cupsOfSugarNeeded);


/* 
======================
La keyword break
=========================
Immagina di voler adottare un cane. 
Hai previsto di recarti al canile ogni giorno per un anno e poi rinunciare. 
Ma cosa accade se trovi il cane dei tuoi sogni al giorno 65? 
Non vorresti continuare ad andare al canile per i successivi 300 giorni solo perché il tuo piano iniziale prevedeva di farlo per un intero anno. 
Nel codice, quando vogliamo interrompere un ciclo prima che la sua condizione di terminazione originaria sia soddisfatta, 
possiamo utilizzare la parola chiave break.

La parola chiave break:
    !- permette al programma di “interrompere” l’esecuzione del ciclo dall’interno del blocco del ciclo stesso.

Osserviamo la sintassi di un’istruzione break:

for (let i = 0; i < 99; i++) {
    if (i > 2 ) {
        break;
    }
    console.log('Banana.');
}

console.log('Orange you glad I broke out the loop!');


Questo è l’output del codice precedente:

Banana.
Banana.
Banana.
Orange you glad I broke out the loop!


Le istruzioni break possono essere particolarmente utili quando iteriamo su strutture dati di grandi dimensioni. Grazie a break, possiamo aggiungere condizioni aggiuntive rispetto a quella principale del ciclo, ed uscire dal ciclo quando tali condizioni vengono soddisfatte.
*/

const rapperArray = ["Lil' Kim", "Jay-Z", "Notorious B.I.G.", "Tupac"];

// Write your code below
for (let i = 0; i<rapperArray.length; i++){
    console.log(rapperArray[i])
    if (rapperArray[i]=== "Notorious B.I.G."){
        break
    }
}

console.log("And if you don't know, now you know.");