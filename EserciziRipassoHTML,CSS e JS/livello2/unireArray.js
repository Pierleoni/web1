let myFirstArr = [1,2,3];
let mysecArr = [4,5,6]
const firstArrOutput = document.querySelector(".first-array"); 
const secondArrOutput = document.querySelector(".second-array"); 
const uniteButton = document.querySelector(".unite"); 

firstArrOutput.textContent = `Primo array: ${myFirstArr}`;
secondArrOutput.textContent = `Secondo array: ${mysecArr}`;

uniteButton.addEventListener("click",()=>{
    let myThirdArr = myFirstArr.concat(mysecArr);
    const newParagraph = document.createElement("p");
    newParagraph.textContent = `Il risultato dell'unione è: ${myThirdArr}`;
    uniteButton.after(newParagraph);
})

