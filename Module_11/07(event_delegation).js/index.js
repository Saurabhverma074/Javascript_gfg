let btnContainer=document.querySelector("#btn-container");

btnContainer.addEventListener("click",(event)=>{
// console.log(event.target.innerText);

let btnText=event.target.innerText;

if(btnText==="red"){
    event.target.classList.toggle("btn-red");
}
})