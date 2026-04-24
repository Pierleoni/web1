const delayedLog = (message, delay)=>{
    
    return new Promise((resolve, reject)=>

        setTimeout(()=>{
            if (delay>=1000){

                resolve(`${message}`)
            }else{
                reject(`Il delay impostato deve partire da almeno 1 secondo: ${delay}`)
            }
        }, delay)
    )
}

export {delayedLog}