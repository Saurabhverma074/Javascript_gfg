let startbutton=document.querySelector(".start");
let countbutton=document.querySelector(".count");

let stopbutton=document.querySelector(".stop");


function showMessage(){
    console.log("Button Clicked");
}

// startbutton.addEventListener("click",showMessage);

startbutton.addEventListener("click",()=>{
  //console.log("Clicked button");

  //startbutton.innerText="Begin";

  if(startbutton.innerText==="Start"){
    startbutton.innerText="Begin";
  }
  else{
    startbutton.innerText="Start";
  }
});

let value=0;
countbutton.addEventListener("click",()=>{
  value++;
  console.log(value);
});


stopbutton.addEventListener("click",()=>{
//    stopbutton.classList.add("btn-red");

    stopbutton.classList.toggle("btn-red");
})