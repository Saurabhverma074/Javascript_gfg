/** Mouse Events */

let startbutton=document.querySelector(".start");
let countbutton=document.querySelector(".count");
let stopbutton=document.querySelector(".stop");

let input=document.querySelector(".input");

// input.addEventListener("mousedown",(event)=>{
// console.log(event.button);
// })



input.body.addEventListener("mousedown",(event)=>{  // in whole body
   let xcor=event.pageX;
   let ycor=event.pageY;
   let cors=`X cor -${xcor},Y cor - ${ycor}`
   console.log(cors);
})



// input.addEventListener("mousedown",(event)=>{
//    let xcor=event.pageX;
//    let ycor=event.pageY;
//    let cors=`X cor -${xcor},Y cor - ${ycor}`
//    console.log(cors);
// })