## Che cosa sono i moduli?

I moduli sono parti riutilizzabili di codice contenute in un file, che possono essere esportate e poi importate per essere utilizzate in un altro file.
==Un programma modulare è un programma i cui componenti possono essere separati, utilizzati singolarmente e combinati per creare un sistema complesso==.

Si consideri il seguente diagramma di un ipotetico programma scritto in my_app.js:


Moduli separati dedicati alla matematica, alla logica del database, alla logica del server e alla formattazione delle date vengono combinati per creare un programma complesso.

> Nota: le parole “modulo” e “file” sono spesso utilizzate come sinonimi.

Invece di scrivere l’intero programma all’interno di my_app.js, i componenti vengono suddivisi in moduli separati, ognuno dei quali gestisce un compito specifico. Ad esempio:

    - database_logic.js potrebbe contenere codice per memorizzare e recuperare dati da un database;

    - date_formatting.js potrebbe contenere funzioni per convertire facilmente valori data da un formato all’altro (un problema molto comune tra i programmatori).

Questa strategia modulare è chiamata **separation of concerns (separazione delle responsabilità)** e risulta utile per diversi motivi.

### Implementazione dei moduli nel programma

Per implementare i moduli è necessaria una minima gestione. 
Adesso trattiamo i moduli CommonJS, in particolare:

1. l’uso dell’oggetto `module.exports`:
    **per esportare codice da un file**;

2. l’uso della funzione `require()`: 
    **per importare funzioni o dati da un modulo**.


#### Implementazioni dei moduli in JavaScript: CommonJS vs ES6
Esistono diversi modi per implementare i moduli, a seconda dell’ambiente di runtime in cui il codice viene eseguito. 
In JavaScript esistono due ambienti principali:

1. Node utilizza nativamente i moduli CommonJS;

2. Il browser utilizza i moduli ES6, che sfruttano una sintassi diversa per importazioni ed esportazioni.

I moduli CommonJS possono essere utilizzati anche nel browser, ma richiedono strumenti aggiuntivi come *bundler o transpiler*: 
    che generalmente li convertono in moduli ES6.


### Implementazione dei moduli CommonJS

Ogni file JavaScript eseguito in Node è trattato come un modulo distinto. Le funzioni e i dati definiti in un modulo possono essere utilizzati da qualsiasi altro modulo, purché vengano correttamente esportati e importati.

Esempio: conversioni tra Celsius e Fahrenheit
Primo programma: water-limits.js
```js
/* water-limits.js */
function celsiusToFahrenheit(celsius) {
    return celsius * (9/5) + 32;
}

const freezingPointC = 0;
const boilingPointC = 100;

const freezingPointF = celsiusToFahrenheit(freezingPointC);
const boilingPointF = celsiusToFahrenheit(boilingPointC);

console.log(`The freezing point of water in Fahrenheit is ${freezingPointF}`);
console.log(`The boiling point of water in Fahrenheit is ${boilingPointF}`);
```

Esecuzione in Node:
```shell
$ node water-limits.js
The freezing point of water in Fahrenheit is 32
The boiling point of water in Fahrenheit is 212
```

Secondo programma: celsius-to-fahrenheit.js
```js
/* celsius-to-fahrenheit.js */
function celsiusToFahrenheit(celsius) {
    return celsius * (9/5) + 32;
}

const celsiusInput = process.argv[2];
const fahrenheitValue = celsiusToFahrenheit(celsiusInput);

console.log(`${celsiusInput} degrees Celsius = ${fahrenheitValue} degrees Fahrenheit`);
```

Spiegazione:

- `process.argv` contiene gli argomenti passati da terminale, ad esempio:
    ['node', 'celsius-to-fahrenheit.js', '100']

- `process.argv[2]` vale `"100"`.

##### Problema: duplicazione del codice

**Entrambi i file definiscono la stessa funzione celsiusToFahrenheit()**.
*Questo comporta duplicazione e difficoltà di manutenzione*.

### `module.exports`

**Per evitare la duplicazione, si crea un modulo separato che esporta le funzioni:**

```js
/* converters.js */
function celsiusToFahrenheit(celsius) {
  return celsius * (9/5) + 32;
}

module.exports.celsiusToFahrenheit = celsiusToFahrenheit;

module.exports.fahrenheitToCelsius = function(fahrenheit) {
  return (fahrenheit - 32) * (5/9);
};
```

Spiegazione:

- `module.exports` è un oggetto fornito da Node.

- A questo oggetto vengono assegnate funzioni da esportare.

- In questo esempio, vengono esportate due funzioni.

### `require()`

La funzione require():
    **importa un modulo, usando un percorso relativo.**

Aggiorniamo water-limits.js:
```js
/* water-limits.js */
const converters = require('./converters.js');

const freezingPointC = 0;
const boilingPointC = 100;

const freezingPointF = converters.celsiusToFahrenheit(freezingPointC);
const boilingPointF = converters.celsiusToFahrenheit(boilingPointC);

console.log(`The freezing point of water in Fahrenheit is ${freezingPointF}`);
console.log(`The boiling point of water in Fahrenheit is ${boilingPointF}`);
```

Ora:

- `require('./converters.js')` 
    **importa tutto l’oggetto module.exports**,

- che viene assegnato alla variabile converters,

- dalla quale si accede alle funzioni con converters.nomeFunzione().

### Oggetti destrutturati per importare solo ciò che serve

**Spesso un modulo esporta molte funzioni, ma un file ne necessita solo alcune.**
In questo caso si può usare la destrutturazione:
```js
/* celsius-to-fahrenheit.js */
const { celsiusToFahrenheit } = require('./converters.js');

const celsiusInput = process.argv[2]; 
const fahrenheitValue = celsiusToFahrenheit(celsiusInput);

console.log(`${celsiusInput} degrees Celsius = ${fahrenheitValue} degrees Fahrenheit`);
```

In questo modo si importa solo la funzione necessaria, senza caricare proprietà inutili.