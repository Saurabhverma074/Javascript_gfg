let input=document.querySelector(".input");

// input.addEventListener("change",()=>{   //in place of change if we write input hange in real time all value while change occur when we put click the cursor in any place
//     console.log(input.value)
// })


// input.addEventListener("input",()=>{   //in place of change if we write input hange in real time all value while change occur when we put click the cursor in any place
//     console.log(input.value)
// })

// input.addEventListener("focus",()=>{
//     console.log(input.value)
// })

input.addEventListener("keyup",()=>{
    console.log(input.value)
})