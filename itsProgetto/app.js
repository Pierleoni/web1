
const URL_BASE = "https://web-3-ffba1-default-rtdb.europe-west1.firebasedatabase.app/tasks"

const input = document.getElementById('task'); 
const button = document.querySelector('.btn')


const addTask = async()=>{
    const value = input.value; 
    console.log(value)
    const newTask = JSON.stringify({text: value, done: false})
    try{

        const response = await fetch(URL_BASE + " .json", 
            {method: "POST", 
                headers: {
                    'Content-Type': 'application/json',
                    },
                    body: newTask}
                );
                if (response.ok){
                    const jsonResponse = await response.json(); 
                    console.log(jsonResponse);
                }
    }catch (error){
        console.log(error); 
    }
}


const getTask = async()=>{
    const container = document.querySelector("#tasks");
    container.innerHTML ="";
    try{
        const response = await fetch(URL_BASE + " .json")
        if(response.ok){

            const dati = await response.json()
            const tasks = Object.keys(dati).map((id=>({
                id, 
                ...dati[id]
            })));
            console.log(tasks)
        }
    }catch(error){
        console.log(error)
    }
    tasks.forEach(t => {
        
        // const container = document.querySelector('#tasks');
        container.innerHTML += "<p>"+t.text+"</p>"
    });
}


button.addEventListener("click", addTask)