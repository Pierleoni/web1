const inventory = {
  sunglasses: 1900,
  pants: 1088,
  bags: 1344
};

function consoleString() {
    console.log("Hello, World!")
}

function add(a,b) {
    // const res = 
    console.log(a+b);
}

consoleString(); 
add(1,2);

const myExecutor = (resolve, reject) =>{
    if (inventory.sunglasses >0){
    resolve('Sunglasses order processed.')
    console.log( 'Sunglasses order processed.')

    }else{
        reject('That item is sold out.')
    }
}

function orderSunglasses(){
    return new Promise((myExecutor))
}; 

const orderPromise = orderSunglasses();
console.log(orderPromise);