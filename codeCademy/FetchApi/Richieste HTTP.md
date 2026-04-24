# Richieste HTTP

Comprendere le richieste HTTP, i metodi HTTP e il modo in cui browser e server comunicano attraverso il web.

### Contesto

Questa pagina è generata da una combinazione di HTML, CSS e JavaScript, inviata a te da Codecademy tramite Internet. 
*Internet è composta da una vasta rete di risorse ospitate su diversi server.* 
Il termine *“risorsa”*: 
    **si riferisce a qualsiasi entità presente sul web, inclusi file HTML, fogli di stile, immagini, video e script.**

Per accedere ai contenuti su Internet, il browser deve richiedere ai server le risorse di cui ha bisogno e successivamente visualizzarle. 
Questo protocollo di richieste e risposte consente di visualizzare questa pagina nel browser.

Questo articolo si concentra su una parte fondamentale del funzionamento di Internet: HTTP.

## Cos’è HTTP

HTTP è l’acronimo di *Hypertext Transfer Protocol*:
    **è utilizzato per strutturare le richieste e le risposte che avvengono su Internet.**
    **HTTP richiede che i dati vengano trasferiti da un punto a un altro attraverso la rete.**

Il trasferimento delle risorse avviene utilizzando *TCP (Transmission Control Protocol).* 
Durante la visualizzazione di questa pagina web, 
**TCP gestisce i canali di comunicazione tra il browser e il server (in questo caso, codecademy.com).**
TCP viene utilizzato per gestire molti tipi di connessioni Internet in cui un computer o un dispositivo deve inviare dati a un altro.

**HTTP rappresenta quindi il linguaggio di comando che i dispositivi alle due estremità della connessione devono seguire per poter comunicare correttamente**.


### HTTP & TCP: come funzionano

Quando digiti un indirizzo come [www.codecademy.com](https://www.codecademy.com/learn) 

nel browser, 
stai impartendo al browser il comando di aprire un canale TCP verso il server che risponde a quell’URL (*Uniform Resource Locator*: **ovvero Localizzatore Uniforme di Risorse**). 
Un URL è paragonabile a un indirizzo di casa o a un numero di telefono, perché **descrive come raggiungere una determinata destinazione.**

In questa situazione, il tuo computer, che effettua la richiesta, è chiamato client. 
L’URL che stai richiedendo è l’indirizzo che appartiene al server. 
**Una volta stabilita la connessione TCP, il client invia al server una richiesta HTTP GET per ottenere la pagina web da visualizzare.** 
**Dopo che il server ha inviato la risposta, la connessione TCP viene chiusa.**

**Se apri nuovamente il sito nel browser, oppure se il browser richiede automaticamente altre risorse al server, viene aperta una nuova connessione che segue lo stesso processo descritto.** 
Le richieste GET sono solo uno dei tipi di metodi HTTP che un client può utilizzare. 
Altri metodi comuni sono: 
1. POST, 
2. PUT  
3. DELETE.

Vediamo ora un esempio di come le richieste GET (il tipo di richiesta più comune) vengono utilizzate per permettere al tuo computer (il client) di accedere alle risorse sul web.


#### Esempio di richiesta GET

Supponiamo che tu voglia consultare gli ultimi corsi disponibili su http://codecademy.com

. 
**Dopo aver digitato l’URL nel browser, il browser estrae la parte http e riconosce che si tratta del protocollo di rete da utilizzare**. 
Successivamente, prende il nome di dominio dall’URL, in questo caso “codecademy.com”, e chiede al *Domain Name Server (DNS)* di Internet di restituire *l’indirizzo IP (Internet Protocol)* corrispondente.

**A questo punto il client conosce l’indirizzo IP di destinazione.** 
Apre quindi una connessione con il server a quell’indirizzo, utilizzando il protocollo HTTP come specificato. 
**Il client invia una richiesta GET al server, che contiene l’indirizzo IP dell’host e, facoltativamente, un payload di dati.**

La richiesta GET contiene il seguente testo:

```
GET / HTTP/1.1
Host: www.codecademy.com
```

Questa richiesta identifica:

1. il tipo di richiesta (GET),

2. il percorso su www.codecademy.com

    (in questo caso “/”),

3. il protocollo utilizzato (HTTP/1.1).

HTTP/1.1 è una revisione della prima versione di HTTP, oggi chiamata HTTP/1.0. 
In HTTP/1.0: 
**ogni richiesta di una risorsa richiedeva una connessione separata al server.** 
HTTP/1.1, invece: 
**riutilizza la stessa connessione più volte, permettendo di recuperare contenuti aggiuntivi (come immagini o fogli di stile) anche dopo aver ricevuto la pagina principale.** 
Di conseguenza, *le richieste HTTP/1.1 hanno una latenza inferiore rispetto a quelle HTTP/1.0.*

La seconda riga della richiesta contiene l’indirizzo del server, ovvero www.codecademy.com

. A seconda dei dati che il browser decide di inviare, possono essere presenti ulteriori righe.

### Risposta del server

Se il server riesce a individuare il percorso richiesto, potrebbe rispondere con il seguente header:
```
HTTP/1.1 200 OK
Content-Type: text/html
```

A questo header segue il contenuto richiesto, che in questo caso è l’insieme di informazioni necessarie per visualizzare www.codecademy.com.

La prima riga, HTTP/1.1 200 OK:
    **conferma che il server comprende il protocollo richiesto dal client (HTTP/1.1) e fornisce un codice di stato HTTP che indica che la risorsa è stata trovata.** 
La seconda riga, Content-Type: 
    **text/html, indica il tipo di contenuto che il server invierà al client.**

Se invece il server non riesce a trovare il percorso richiesto dal client, risponderà con il seguente header:
```
HTTP/1.1 404 NOT FOUND
```

In questo caso, il server conferma di comprendere il protocollo HTTP, ma il codice di stato 404 NOT FOUND indica che la risorsa specifica richiesta non è stata trovata. 
Ciò può accadere se il contenuto è stato spostato, se il percorso dell’URL è stato digitato in modo errato o se la pagina è stata rimossa. Questo errore è comunemente noto come errore 404.

Un’analogia

Comprendere il funzionamento di HTTP può risultare complesso, perché è difficile osservare direttamente cosa stia facendo il browser. 
Inoltre, l’uso di numerosi acronimi può rendere la spiegazione meno immediata. Per questo motivo, utilizziamo un’analogia più familiare.

Immagina Internet come una città. Tu sei un client e il tuo indirizzo determina dove puoi essere raggiunto. 
Le attività commerciali della città, come Codecademy.com, soddisfano le richieste che vengono inviate loro. 
Le altre abitazioni sono occupate da altri client, come te, che inviano richieste e si aspettano risposte da queste attività. 
Questa città dispone anche di un servizio postale estremamente veloce: un esercito di portalettere che viaggiano su treni alla velocità della luce.

Supponiamo che tu voglia leggere il giornale del mattino. 
Per ottenerlo, scrivi ciò che desideri in un linguaggio chiamato HTTP e chiedi al portalettere locale di recuperarlo presso una specifica attività. Il portalettere accetta la richiesta, costruisce quasi istantaneamente una linea ferroviaria (la connessione) tra casa tua e l’attività, e viaggia su un treno chiamato TCP fino all’indirizzo indicato.

Una volta arrivato, il portalettere si rivolge a uno degli impiegati disponibili per soddisfare la richiesta. L’impiegato cerca la pagina del giornale richiesta, ma non riesce a trovarla e comunica l’esito negativo al portalettere.

Il portalettere torna indietro sul treno alla velocità della luce, smantellando i binari durante il viaggio di ritorno, e ti informa che si è verificato un problema: “404 Not Found”. Dopo aver controllato ciò che avevi scritto, ti accorgi di aver sbagliato il titolo del giornale. Correggi l’errore e fornisci il titolo corretto al portalettere.

Questa volta il portalettere riesce a recuperare il giornale dall’attività. Ora puoi leggere tranquillamente il tuo giornale, fino a quando deciderai di leggere la pagina successiva: a quel punto, dovrai effettuare una nuova richiesta e consegnarla nuovamente al portalettere.

### Che cos’è HTTPS?
Poiché una richiesta HTTP può essere letta da chiunque in determinati punti della rete, non è una buona idea trasmettere informazioni come il numero della carta di credito o una password utilizzando questo protocollo. 
Fortunatamente, molti server supportano HTTPS( acronimo di HTTP Secure) che consente di crittografare i dati inviati e ricevuti.

HTTPS è fondamentale quando si scambiano informazioni sensibili o personali da e verso i siti web. 
Tuttavia, la sua adozione dipende dalle aziende che gestiscono i server: sono loro a doverlo configurare.

Per supportare HTTPS, un’azienda deve richiedere un certificato digitale a una Certificate Authority (Autorità di Certificazione), che garantisce l’identità del server e permette di stabilire una comunicazione sicura.