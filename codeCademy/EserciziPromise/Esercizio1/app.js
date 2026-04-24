import { delayedLog } from "./delayedLog.js"

const obj = {
    message : "Hello, World!",
    delay: 1000
}



delayedLog(obj.message, obj.delay)
.then((successMessage)=>{
    console.log(successMessage);
})
.catch((errorMessage)=>{
    console.log(errorMessage)
})