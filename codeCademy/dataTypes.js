/* 
==============
I tipi di dato
===============
I tipi di dato vengono utilizzati per classificare le diverse categorie di valori impiegati nella programmazione. 
In JavaScript esistono otto tipi di dato fondamentali:

1. Number: 
    - Qualsiasi numero, inclusi i valori decimali: 4, 8, 1516, 23.42.

2. BigInt: 
    - Qualsiasi numero maggiore di 2⁵³−1 o minore di −(2⁵³−1), con la lettera n in coda al valore: 1234567890123456n.

3. String: 
    - Qualsiasi sequenza di caratteri della tastiera (lettere, numeri, spazi, simboli ecc.) racchiusa tra apici singoli '...' o doppi "...". Si utilizza spesso il termine “stringa” come sinonimo di testo.

4. Boolean: 
    - Può assumere un solo valore tra true o false (senza virgolette). È utile pensarli come interruttori acceso/spento o come risposte a domande sì/no.

5. Null: 
    - Indica l’assenza intenzionale di un valore, rappresentata dalla parola chiave null.

6. Undefined: 
    - Anch’esso rappresenta l’assenza di un valore ed è indicato dalla parola chiave undefined. La differenza rispetto a null è semantica: undefined significa che un valore non esiste o non è stato definito.

7. Symbol: 
    - Un tipo introdotto più recentemente, rappresenta identificatori unici utili in contesti di programmazione avanzata. Per ora non è necessario approfondirlo.

8. Object: 
    - Collezioni di dati correlati.

I primi sette tipi: 
    - appartengono alla categoria dei tipi primitivi, ovvero i tipi di dato più elementari del linguaggio. 
Gli oggetti sono strutture più complesse, che verranno approfondite in seguito.

All’inizio può sembrare che otto tipi siano pochi, 
ma con il tempo si scoprirà come sia possibile ottenere una grande varietà di risultati sfruttando correttamente ciascuno di essi. Approfondendo il funzionamento degli oggetti sarà inoltre possibile creare collezioni di dati articolate.

Prima di passare oltre, è opportuno familiarizzare con stringhe e numeri.

console.log('Location of Codecademy headquarters: 575 Broadway, New York City');
console.log(40);
Nell’esempio precedente, abbiamo prima stampato una stringa. 
La nostra stringa non è composta da una sola parola; 
include infatti lettere maiuscole e minuscole, spazi e punteggiatura.

Successivamente, abbiamo stampato il numero 40; si noti che non sono state utilizzate le virgolette.

*/

// Loggiamo la stringa 'JavaScript' nella console.

console.log('JavaScript')

// Ora loggiamo il numero 2011 nella console

console.log(2011)

// Stampiamo la stringa 'Woohoo! I love to code! #codecademy' nella console 
console.log('Woohoo! I love to code! #codecademy')

// Stampiamo il numero 20.49 nella console 
console.log(20.49)