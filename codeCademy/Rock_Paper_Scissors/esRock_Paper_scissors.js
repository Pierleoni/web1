
const ask = 'Scegli una mossa:';

function movesByUser(mosse = ["Roccia", "Carta", "Forbice"]){
    
    // Inzializzo la risposta dell'utente con un valore valido presente nell'array mosse
    let response = "Roccia"; 
    if (response=== mosse[0]){
        console.log(`L\'utente ha scelto: \'Roccia\'`);
    }else if (response=== mosse[1]){
        console.log(`L\'utente ha scelto: \'Carta\'`);
        
    } else if (response=== mosse[2]){
        console.log(`L\'utente ha scelto: \'Forbice\'`)
    }else{
        console.log("Errore! Valore non valido.\nRiprova!")
    };
}

function moveByHost(){
    let random = Math.floor(Math.random()*3); 
    if (random === 0){
        const firstChoose = "Roccia"; 
        console.log(`L\' host ha scelto ${firstChoose}`);
    
    }else if (random === 1) {
        const secondChoose = "Carta";
        console.log(`L\' host ha scelto ${secondChoose}`)
        
    }else if (random === 2){
        const thirdChoose = "Forbice";
        console.log(`L\' host ha scelto ${thirdChoose}`);
    }else{
        
        console.log("Errore!")
        
    }
}

function endOfMatch(){
    if (response === 'Roccia' && random === 0 || response === "Carta" && random === 1 || response === "Forbice" && random ===2 ){
        console.log("Pareggio!");
    }else if (response === "Carta" && random === 0){
        console.log(`'${response}' vs \'Roccia\'.L\'utente ha vinto!`);
    }else if (response === "Forbice" && random === 1){
        console.log(`'${response}' taglia \'Carta\'.L\'Utente ha vinto!`);
    }else if(response === 'Roccia' && random === 2){
        console.log(`${response} schiaccia la \'Forbice\'. L\'utente ha vinto!`);
    }else if (response === 'Forbice' && random ===0){
        console.log(`Il \'Sasso\' schiaccia la '${response}'. L\'host ha vinto! `);
    }else if (response === 'Carta' && random === 2){
        console.log(`La Forbice taglia la ${response}. L\'host ha vinto!`);
    }else if (response === 'Roccia' && random === 1){
        console.log(`La carta copre il ${response}.L\' host ha vinto!`)
    };
}