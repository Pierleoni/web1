/* 
===================================
Introduzione alle classi
===================================
JavaScript è un linguaggio di programmazione orientato agli oggetti (OOP) che possiamo utilizzare per modellare elementi del mondo reale. In questa lezione impareremo a creare classi. Le classi sono uno strumento che gli sviluppatori utilizzano per produrre rapidamente oggetti simili.

Ad esempio, consideriamo un oggetto che rappresenta un cane chiamato Halley. 
Questo cane ha una proprietà _name 
con valore 'Halley' e una proprietà _behavior con valore 0. 
Ecco come possiamo creare l’oggetto halley:

let halley = {
    _name: 'Halley',
    _behavior: 0,
    
    get name() {
        return this._name;
    },
  
    get behavior() {
    return this._behavior;
  },
    
  incrementBehavior() {
    this._behavior++;
  }
}


Ora immaginiamo di possedere un asilo per cani e di voler creare un catalogo di tutti i cani che ne fanno parte. Invece di utilizzare la sintassi precedente per ogni cane che si iscrive, possiamo creare una classe Dog che funzioni come modello per creare nuovi oggetti Dog. Per ogni nuovo cane, potremo fornire un valore per il suo nome.

Come possiamo vedere, le classi sono un ottimo modo per ridurre il codice duplicato e diminuire il tempo necessario per il debugging.

Dopo aver gettato le basi delle classi nei primi esercizi, introdurremo anche l’ereditarietà e i metodi statici, due funzionalità che renderanno il nostro codice più efficiente e significativo.



Oggetti vs Classi in JavaScript
1. Le classi hanno un costruttore

Una classe dispone di un metodo speciale chiamato constructor(): 
    !- che viene eseguito automaticamente quando crei un’istanza con new.

Esempio:

class Dog {
  constructor(name) {
    this.name = name;
    this.behavior = 0;
  }
}


Negli oggetti letterali, invece, 
non esiste un costruttore. 
Sei tu a definire tutto manualmente:

const dog = {
  name: 'Halley',
  behavior: 0
};



2. Il this in una classe fa sempre riferimento all’istanza

Quando usi una classe, 
ogni volta che crei un nuovo oggetto con new Dog(),
!il this all’interno della classe fa riferimento a quell’istanza specifica.

incrementBehavior() {
    this.behavior++;   // this → il singolo cane
}


Negli oggetti letterali, invece, 
this fa riferimento all'oggetto stesso, 
ma solo quando i metodi vengono richiamati correttamente. 
Inoltre non esiste un meccanismo integrato per creare copie con gli stessi metodi.

✔️ 3. Una classe serve come “stampino” per creare oggetti simili

Una classe in JavaScript è, di fatto, un modello.
Ogni volta che scrivi:

const dog1 = new Dog('Fido');
const dog2 = new Dog('Max');


Crei due oggetti simili con la stessa struttura e gli stessi metodi.

!Con un oggetto letterale ({ ... }) invece crei un singolo oggetto, 
!e se devi crearne altri simili devi copiarlo manualmente oppure scrivere una factory function.

Sebbene anche gli oggetti letterali possono usare il this, viè comunque una differenza 
con le classi relative proprio a: 
    come viene gestito il this 
    quanto esso è affidabile


Quindi, come visto nella lezione precedente, 
gli oggetti letterali possono usare this

Negli oggetti creati con la sintassi { ... }, i metodi possono usare this:

const dog = {
  name: 'Halley',
  behavior: 0,
  incrementBehavior() {
    this.behavior++;   // this → dog
  }
};


Finché il metodo viene chiamato così:

dog.incrementBehavior();


this fa riferimento all’oggetto dog.


Tuttavia il this è più stabile e prevedibile. 
Quindi negli oggetti letterali ({...}) il this dipende da come viene chiamata la funzione

Esempio:

const dog = {
  name: 'Halley',
  speak() {
    console.log(this.name);
  }
};

const f = dog.speak;
f();   // ❌ this = undefined (in strict mode)


!Qui il metodo perde il contesto, perché this si basa sull’oggetto che effettivamente effettua la chiamata, non sull’oggetto in cui è definito.

✔️ Nelle classi, invece, this è progettato per funzionare come nelle OOP classiche

Quando scrivi:

class Dog {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(this.name);
  }
}


E poi:

const f = new Dog("Halley");
const s = f.speak;
s();  // ❌ Anche qui this = undefined se non bindato


È vero che nelle classi il problema esiste ancora, 
perché JavaScript usa il late binding del this.

La differenza reale è questa:

!➡️ Le classi sono progettate per essere usate sempre tramite istanze:

f.speak();


!➡️ Esistono pattern dedicati per mantenere il this, come il binding nel costruttore:

this.speak = this.speak.bind(this);


Oppure l’uso di class fields:

speak = () => {
  console.log(this.name);
}


Questi pattern NON si usano normalmente negli oggetti letterali.

Quind in sintesi 
Oggetti e classi entrambi usano this.
La differenza è che:
    !le classi offrono un modello strutturato e prevedibile per creare molte istanze con proprietà e metodi condivisi, 
    !mentre negli oggetti il this è più fragile e dipende dal contesto di chiamata.
*/

// Definisco la classe  
class Dog {
    // Uso il construttore della classe per assegnare e inizializzare l'attributo name della classe 
    // E per inizializzare la proprietà behavior a 0 
    constructor(name) {
        this._name = name;
        this._behavior = 0;
    }

    // Metodo getter: restiuisce il valore della proprietà name 
    get name() {
        return this._name;
    }
    // Metodo getter: restituisce il valore di behavior
    get behavior() {
        return this._behavior;
    }   

    // Metodo per incrementare il valore di behavior di 1
    incrementBehavior() {
        this._behavior ++;
    }
}
const halley = new Dog('Halley');
console.log(halley.name); // Print name value to console
console.log(halley.behavior); // Print behavior value to console
halley.incrementBehavior(); // Add one to behavior
console.log(halley.name); //Print name value to console
console.log(halley.behavior); // Print behavior value to console



/* 
===========================
Il costruttore
===========================

Nell’esercizio precedente, 
abbiamo creato una classe chiamata Dog 
e l’abbiamo utilizzata per produrre un oggetto Dog.

Sebbene ci siano molte somiglianze tra la sintassi delle classi e quella degli oggetti, 
c’è un metodo importante che le distingue. 
Si chiama constructor. 
!JavaScript chiama il metodo .constructor() ogni volta che crea una nuova istanza di una classe.

class Dog {
  constructor(name) {
    this.name = name;
    this.behavior = 0;
  }
}


- Dog è il nome della nostra classe. 
    ?Per convenzione, i nomi delle classi sono scritti in PascalCase e con la lettera iniziale maiuscola.

- JavaScript invoca il metodo .constructor() 
    ogni volta che creiamo una nuova istanza della classe Dog.

!- Questo metodo .constructor() accetta un argomento, name.

- All’interno del .constructor(), utilizziamo la parola chiave this. 
    Nel contesto di una classe, 
    !this si riferisce a un’istanza della classe stessa. 
    Nel caso della classe Dog, 
    this viene usato per impostare il valore della proprietà name dell’istanza sul valore dell’argomento name.

- Oltre a name, creiamo una proprietà chiamata behavior, che tiene traccia del numero di volte in cui un cane si comporta male. 
    La proprietà behavior viene sempre inizializzata a zero.

*/

class Surgeon{
    name; 
    departement; 
    constructor(name, departement){
        this.name = name; 
        this.department = departement;
    }
}



/* 
==================================
Istanza 
==================================
Ora siamo pronti per creare istanze di classe. 
!Un’istanza è un oggetto che contiene i nomi delle proprietà e i metodi di una classe, ma con valori delle proprietà unici. 
Vediamo l’esempio della classe Dog.

class Dog {
  constructor(name) {
    this.name = name;
    this.behavior = 0;
  } 
}

const halley = new Dog('Halley'); // Creiamo una nuova istanza di Dog
console.log(halley.name); // Mostra il valore della proprietà name salvato in halley
/ Output: 'Halley'


Analizziamo la riga di codice passo passo:

1. Creiamo una nuova variabile chiamata halley che conterrà un’istanza della classe Dog.

2. Usiamo la parola chiave new per generare una nuova istanza della classe Dog. 
    new chiama il constructor:
        esegue il codice al suo interno e restituisce la nuova istanza.

Passiamo la stringa 'Halley' al constructor della classe Dog, 
che imposta la proprietà name su 'Halley'.

Infine, stampiamo il valore salvato nella proprietà name dell’oggetto halley, 
che mostra 'Halley' in console.

Così impari a creare istanze di una classe. Nella prossima lezione vedrai come aggiungere getter, setter e metodi.

*/

class Surgeon1{
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

}

// Creo istanza di questa nuova classe 
const surgeonRomero = new Surgeon("Francisco Romero", "Cardiovascular");
// Creo un altra istanza 
const surgeonJackson = new Surgeon("Ruth Jackson", 'Orthopedics');


/* 
========================================
I metodi 
=================================
A questo punto disponiamo di una classe Dog che istanzia oggetti con le proprietà name e behavior. 
Di seguito aggiungeremo getter e un metodo per rendere più completa la nostra classe.

La sintassi dei metodi e dei getter all’interno di una classe è la stessa utilizzata negli oggetti, 
!con la differenza che non possiamo inserire virgole tra un metodo e l’altro.

class Dog {
  constructor(name) {
    this._name = name;
    this._behavior = 0;
  }
    
  get name() {
    return this._name;
  }
  
  get behavior() {
    return this._behavior;
  }
  
  incrementBehavior() {
    this._behavior++;
  }
}


Nel precedente esempio abbiamo aggiunto due getter chiamati name e behavior. 
Si noti che abbiamo anche anteposto un trattino basso (_name e _behavior) ai nomi delle proprietà interne,
per indicare che tali proprietà non dovrebbero essere accessibili direttamente.

Sotto ai getter abbiamo aggiunto un metodo chiamato incrementBehavior(). 
Quando invochiamo .incrementBehavior() su un’istanza di Dog, 
esso incrementa di 1 la proprietà _behavior.

Tra un metodo e l’altro non sono state inserite virgole.

*/

class Surgeon2 {
  constructor(name, department) {
    this._name = name;
    this._department = department;
    // Aggioungo una proprietà e la inizializzo a venti 
    this._remainingVacationDays = 20; 
  }
    // Definisco metodo getter per il name
    get name(){
        return this._name;
    }
    // Definisco metodo getter per la proprietà department
    get department(){
        return this._department;
    }

    // Getter per la proprietà remainingVacationDays
    get remainingVacationDays(){
        return this._remainingVacationDays;

    }
    takeVacationDays(daysOff){
        this._remainingVacationDays -= daysOff ;
        

    }
}

const surgeonRomero2 = new Surgeon('Francisco Romero', 'Cardiovascular');
const surgeonJackson2 = new Surgeon('Ruth Jackson', 'Orthopedics');


/* 

=======================
Invocazione dei Metodi
=======================
Infine, 
utilizziamo i nuovi metodi per accedere e manipolare i dati delle istanze della classe Dog.

class Dog {
  constructor(name) {
    this._name = name;
    this._behavior = 0;
  }
    
  get name() {
    return this._name;
  }
  
  get behavior() {
    return this._behavior;
  }   
  
  incrementBehavior() {
    this._behavior++;
  }
}

const halley = new Dog('Halley');


Nell’esempio sopra, 
creiamo la classe Dog, 
quindi creiamo un’istanza e la assegniamo a una variabile chiamata halley.

La sintassi per chiamare metodi e getter su un’istanza è la stessa che si utilizza per gli oggetti: 
    si scrive l’istanza seguita da un punto, 
    quindi il nome della proprietà o del metodo. 
    Per i metodi è necessario includere le parentesi tonde.

Creiamo ora due istanze della classe Dog e invochiamo il metodo .incrementBehavior() su una di esse.

let nikko = new Dog('Nikko'); // Crea un cane chiamato Nikko
nikko.incrementBehavior(); // Aggiunge 1 al comportamento dell'istanza nikko
let bradford = new Dog('Bradford'); // Crea un cane chiamato Bradford
console.log(nikko.behavior); // Stampa 1 nella console
console.log(bradford.behavior); // Stampa 0 nella console


Nel precedente esempio abbiamo creato due nuove istanze della classe Dog: 
nikko e bradford.
Poiché incrementiamo il comportamento dell’istanza nikko, ma non quello di bradford, 
l’accesso a nikko.behavior restituisce 1, 
mentre l’accesso a bradford.behavior restituisce 0.

*/

class Surgeon3 {
  constructor(name, department) {
    this._name = name;
    this._department = department;
    this._remainingVacationDays = 20;
  }
  
  get name() {
    return this._name;
  }
  
  get department() {
    return this._department;
  }
  
  get remainingVacationDays() {
    return this._remainingVacationDays;
  }
  
    takeVacationDays(daysOff) {
        this._remainingVacationDays -= daysOff;
  }
}

const surgeonRomero3 = new Surgeon('Francisco Romero', 'Cardiovascular');
const surgeonJackson3 = new Surgeon('Ruth Jackson', 'Orthopedics');

console.log(surgeonRomero3.name);
surgeonJackson3.takeVacationDays(3);
console.log(surgeonRomero3.remainingVacationDays);

/* 
=====================
Ereditarietà
====================
Immaginiamo che il nostro servizio di doggy daycare stia avendo così tanto successo da decidere di espandere l’attività aprendo anche un centro per gatti. 
Prima dell’apertura, dobbiamo creare una classe Cat così da poter generare velocemente nuove istanze di gatti.
Sappiamo che le proprietà della classe Cat (name, behavior) sono simili a quelle della classe Dog. Tuttavia, ci saranno delle differenze, perché naturalmente i gatti non sono cani.

Supponiamo di definire la classe Cat in questo modo:

class Cat {
  constructor(name, usesLitter) {
    this._name = name;
    this._usesLitter = usesLitter;
    this._behavior = 0;
  }
    
  get name() {
    return this._name;
  }
 
  get usesLitter() {
    return this._usesLitter;
  }

  get behavior() {
    return this._behavior;
  }  
  
  incrementBehavior() {
    this._behavior++;
  }
}


In questo esempio creiamo una classe Cat. 
Essa condivide alcune proprietà (_name e _behavior) e un metodo (.incrementBehavior()) con la classe Dog degli esercizi precedenti.
La classe Cat contiene inoltre una proprietà aggiuntiva (_usesLitter), 
che memorizza un valore booleano per indicare se il gatto usa la lettiera.

Quando più classi condividono proprietà o metodi, 
diventano candidate all’ereditarietà — 
uno strumento che permette agli sviluppatori di ridurre la quantità di codice da scrivere.

Con l’ereditarietà possiamo: 
    !creare una classe genitore (nota anche come superclasse) che contiene proprietà e metodi comuni a più classi figlie (note come sottoclassi). 
    !Le classi figlie ereditano le proprietà e i metodi dalla classe genitore.

Rendiamo astratte le proprietà e i metodi condivisi dalle classi Cat e 
Dog creando una superclasse chiamata Animal.

class Animal {
  constructor(name) {
    this._name = name;
    this._behavior = 0;
  }
    
  get name() {
    return this._name;
  }
  
  get behavior() {
    return this._behavior;
  }   
    
  incrementBehavior() {
    this._behavior++;
  }
} 


Nell’esempio precedente, 
la classe Animal contiene le proprietà e 
i metodi condivisi tra le classi Cat e Dog (name, behavior, .incrementBehavior()).

Il diagramma nell’ambiente di lavoro mostra le relazioni che vogliamo creare tra le classi Animal, Cat e Dog.




Nell’esercizio precedente abbiamo creato una classe genitore chiamata Animal, 
destinata a due classi figlie chiamate Cat e Dog.

La seguente classe Animal contiene le proprietà e i metodi condivisi da Cat e Dog:

class Animal {
  constructor(name) {
    this._name = name;
    this._behavior = 0;
  }
    
  get name() {
    return this._name;
  }
  
  get behavior() {
    return this._behavior;
  }   
  
  incrementBehavior() {
    this._behavior++;
  }
} 


Il codice seguente mostra la classe Cat, che erediterà le informazioni dalla classe Animal:

class Cat {
  constructor(name, usesLitter) {
    this._name = name;
    this._usesLitter = usesLitter;
    this._behavior = 0;
  }
    
  get name() {
    return this._name;
  }
  
  get behavior() {
    return this._behavior;
  }
  
  get usesLitter() {
    return this._usesLitter;
  }
  
  incrementBehavior() {
    this._behavior++;
  }
}





*/

class  HospitalEmployee {
    constructor (name){
        this._name = name; 
        this._remainingVacationDays = 20;
    
    }
    get name (){
        return this._name;
    }

    get remainingVacationDays(){
        return this._remainingVacationDays;
    }

    takeVacationDays(daysOff){
        this._remainingVacationDays -= daysOff;
    }
}




/* 
==============
Ereditarietà 2
==============
Abbiamo astratto le proprietà e i metodi condivisi delle nostre classi Cat e Dog 
all’interno di una classe genitore chiamata Animal:

class Animal {
  constructor(name) {
    this._name = name;
    this._behavior = 0;
  }
    
  get name() {
    return this._name;
  }
  
  get behavior() {
    return this._behavior;
  }
    
  incrementBehavior() {
    this._behavior++;
  }
} 


Ora che queste proprietà e questi metodi condivisi risiedono nella classe genitore Animal, 
possiamo estenderli nella sottoclasse Cat:

class Cat extends Animal {
    constructor(name, usesLitter) {
        super(name);
        this._usesLitter = usesLitter;
  }
}


Nell’esempio sopra, abbiamo creato una nuova classe chiamata Cat che estende la classe Animal. 
È importante concentrarsi sulle nuove parole chiave: extends e super.

La parola chiave extends: 
    !- rende disponibili nella classe Cat le proprietà e i metodi definiti nella classe Animal.

Il constructor, viene eseguito quando viene creato un nuovo oggetto Cat, accetta due argomenti: name e usesLitter.

!La parola chiave super richiama il costruttore della classe genitore. 
In questo caso, super(name) passa l’argomento name al costruttore della classe Animal. 
Quando il costruttore di Animal viene eseguito, 
imposta this._name = name per le nuove istanze Cat.

_usesLitter è una proprietà esclusiva della classe Cat, 
quindi viene inizializzata all’interno del costruttore della stessa classe.

Si noti che:
    !super() deve essere chiamato nella prima linea del costruttore della sottoclasse. 
    In un costruttore di sottoclasse, 
    !è obbligatorio invocare super() prima di utilizzare this; 
    in caso contrario, JavaScript genererà un reference error. 
    !Per evitare errori, è buona norma chiamare super() immediatamente all’inizio del costruttore della sottoclasse.

Di seguito creiamo un’istanza della classe Cat e 
ne leggiamo il nome con la stessa sintassi utilizzata per la classe Dog:

const bryceCat = new Cat('Bryce', false); 
console.log(bryceCat._name); // output: Bryce


Nell’esempio precedente, viene creata una nuova istanza della classe Cat, 
chiamata bryceCat. 
Passiamo 'Bryce' e false come argomenti per name e usesLitter. 
Chiamando console.log(bryceCat._name), il programma stampa Bryce.

In questo esempio, 
abbiamo evitato le buone pratiche richiamando direttamente la proprietà _name. 
Nel prossimo esercizio, 
correggeremo questo comportamento utilizzando un metodo getter ereditato per accedere correttamente alla proprietà name.

*/


// Definisco la classe figlia di HospitalEmployee
// class Nurse extends HospitalEmployee{
//     constructor(name, certifications){
//         // Queste due prorpeità vengono ereditate dalla classe padre
//         super(name)
//         // super(remainingVacationDays)
        
//         this._certifications = certifications
//     }
// }

// const nurseOlynyk = new Nurse("Olynyk", ['Trauma', 'Pediatrics'])




/* 
=================
Ereditarietà IV
================

Ora che sappiamo come creare un oggetto che eredita proprietà da una classe genitore, 
concentriamoci sui metodi.

Quando utilizziamo la parola chiave extends in una dichiarazione di classe, 
tutti i metodi del genitore diventano disponibili nella classe figlia.

Di seguito, estendiamo la nostra classe Animal creando la sottoclasse Cat.

class Animal {
    constructor(name) {
        this._name = name;
        this._behavior = 0;
    }
    
    get name() {
        return this._name;
    }
  
    get behavior() {
        return this._behavior;
  }
  
  incrementBehavior() {
    this._behavior++;
  }
} 

class Cat extends Animal {
  constructor(name, usesLitter) {
    super(name);
    this._usesLitter = usesLitter;
  }
}

const bryceCat = new Cat('Bryce', false);


Nell’esempio precedente, la classe Cat estende Animal. 
Di conseguenza, Cat ha accesso ai getter definiti in Animal 
e al metodo .incrementBehavior().

Sempre nel codice superiore, creiamo un’istanza di Cat chiamata bryceCat. 
Poiché bryceCat ha accesso al getter .name, il codice seguente stamperà 'Bryce' nella console:

console.log(bryceCat.name);


Dato che la parola chiave extends porta con sé tutti i getter e i metodi del genitore nella classe figlia, 
?bryceCat.name invoca il getter .name() e restituisce il valore della proprietà _name.

Ora considera un esempio più articolato e prova a rispondere alla domanda:
Che cosa stamperà in console il codice seguente?

bryceCat.incrementBehavior(); // Chiama .incrementBehavior() sull’istanza Cat
console.log(bryceCat.behavior); // Stampa il valore salvato in behavior


La risposta corretta è 1. 
Ecco il motivo:

1. La classe Cat eredita la proprietà _behavior, il getter .behavior() 
    e il metodo .incrementBehavior() dalla classe Animal.

2. Quando abbiamo creato l’istanza bryceCat, 
    il costruttore di Animal ha impostato _behavior a 0.

3. La prima riga di codice chiama il metodo ereditato 
    .incrementBehavior(), che incrementa _behavior da 0 a 1.

4. La seconda riga richiama il getter .behavior(), 
    che restituisce il valore contenuto in _behavior, cioè 1.

*/

// nurseOlynyk.takeVacationDays(5);
// console.log(nurseOlynyk.remainingVacationDays)



/* 
==================
Ereditarietà V
================

Oltre alle funzionalità ereditate, 
le classi figlie possono contenere proprietà, getter, setter e metodi propri.

Di seguito, 
abbiamo aggiunto un getter .usesLitter() alla classe Cat. 
La sintassi per creare getter, setter e metodi è la stessa utilizzata in qualunque altra classe.

class Cat extends Animal {
  constructor(name, usesLitter) {
    super(name);
    this._usesLitter = usesLitter;
  }
    
  get usesLitter() {
    return this._usesLitter;
  }
}


Nell’esempio precedente, 
creiamo un getter .usesLitter() nella classe Cat, 
che restituisce il valore salvato nella proprietà _usesLitter.

Confrontiamo questa versione della classe Cat con quella che avevamo creato senza ereditarietà:

class Cat {
  constructor(name, usesLitter) {
    this._name = name;
    this._usesLitter = usesLitter;
    this._behavior = 0;
  }
    
  get name() {
    return this._name;
  }
  
  get usesLitter() {
    return this._usesLitter;
  }
  
  get behavior() {
    return this._behavior;
  }   
  
  incrementBehavior() {
    this._behavior++;
  }
}


Abbiamo ridotto il numero di righe necessarie per creare la classe Cat di circa la metà. 
È vero che abbiamo introdotto una classe aggiuntiva, Animal, 
il che potrebbe far sembrare inutile la riduzione della dimensione della classe Cat. 
Tuttavia, i vantaggi dell’ereditarietà — 
risparmio di tempo, leggibilità, efficienza — 
aumentano man mano che cresce il numero e la complessità delle sottoclassi.

Uno dei benefici principali consiste nel fatto che, 
quando è necessario modificare un metodo o una proprietà condivisi da più classi, 
basta aggiornare la classe genitore, 
senza dover intervenire su ogni sottoclasse individualmente.

Prima di concludere con l’ereditarietà, osserviamo come potremmo creare un’altra sottoclasse, chiamata Dog:

class Dog extends Animal {
  constructor(name) {
    super(name);
  }
}


Questa classe Dog ha accesso alle stesse proprietà, getter, setter e metodi della classe Dog che avevamo realizzato senza ereditarietà, ma presenta dimensioni pari a un quarto rispetto all’originale.

Ora che abbiamo astratto le funzionalità comuni dell’asilo per animali, è facile vedere come potremmo estendere ulteriormente Animal per supportare altre classi come Rabbit, Bird o persino Snake.

*/

class Nurse extends HospitalEmployee{
    constructor(name, certifications){
        // Queste due prorpeità vengono ereditate dalla classe padre
        super(name)
        
        
        this._certifications = certifications
    }
    get certifications (){
        return this._certifications;
    }
    addCertification(newCertification){
        this._certifications.push(newCertification);
    }
}

const nurseOlynyk = new Nurse("Olynyk", ['Trauma', 'Pediatrics']);
nurseOlynyk.takeVacationDays(5);
console.log(nurseOlynyk.remainingVacationDays);
nurseOlynyk.addCertification('Genetics')
console.log(nurseOlynyk.certifications);



/* 
==============================
Static method (metodi statici)
==============================
A volte vogliamo che una classe abbia dei metodi che non sono disponibili 
nelle singole istanze, ma che possono essere chiamati direttamente dalla classe.

Prendiamo come esempio la classe Date: 
    - possiamo sia creare istanze Date per rappresentare qualunque data desideriamo, 
    sia chiamare metodi statici come Date.now(), 
    che restituisce la data corrente, direttamente dalla classe.
Il metodo .now() è statico:
    !quindi può essere chiamato dalla classe, ma non da un’istanza.

Ecco come usare la parola chiave static per creare un metodo statico chiamato generateName nella nostra classe Animal:

class Animal {
  constructor(name) {
    this._name = name;
    this._behavior = 0;
  }
    
  static generateName() {
    const names = ['Angel', 'Spike', 'Buffy', 'Willow', 'Tara'];
    const randomNumber = Math.floor(Math.random()*5);
    return names[randomNumber];
  }
}


Nell’esempio sopra creiamo un metodo statico .generateName():
    !che restituisce un nome casuale quando viene chiamato.
Grazie alla parola chiave static, possiamo accedere a .generateName() solo tramite la classe Animal.

Sintassi per chiamarlo:

console.log(Animal.generateName()); // restituisce un nome


!.generateName() non può essere chiamato dalle istanze della classe Animal né dalle istanze delle sue sottoclassi:

const tyson = new Animal('Tyson');
tyson.generateName(); // TypeError


Questo esempio genera un errore, perché un metodo statico (.generateName()) non può essere chiamato su un’istanza (tyson).

*/

// class HospitalEmployee {
//   constructor(name) {
//     this._name = name;
//     this._remainingVacationDays = 20;
//   }
  
//   get name() {
//     return this._name;
//   }
  
//   get remainingVacationDays() {
//     return this._remainingVacationDays;
//   }
  
//   takeVacationDays(daysOff) {
//     this._remainingVacationDays -= daysOff;
//   }
//   static generatePassword(){
//     const randomPassword = Math.floor(Math.random()*10000);
//     return randomPassword;
//   }
// }

// class Nurse extends HospitalEmployee {
//   constructor(name, certifications) {
//     super(name);
//     this._certifications = certifications;
//   } 
  
//   get certifications() {
//     return this._certifications;
//   }
  
//   addCertification(newCertification) {
//     this.certifications.push(newCertification);
//   }
// }

// const nurseOlynyk = new Nurse('Olynyk', ['Trauma','Pediatrics']);
// nurseOlynyk.takeVacationDays(5);
// console.log(nurseOlynyk.remainingVacationDays);
// nurseOlynyk.addCertification('Genetics');
// console.log(nurseOlynyk.certifications);