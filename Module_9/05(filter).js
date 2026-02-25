const arr=[1,2,3,4,5,6,7,8];


const output=arr.filter(number=>{
    return number<5;
});
console.log(output);












// function filterNumber(arr){
//     const tempArr=[];
//     for(let number of arr){
//         if(number>5){
//             tempArr.push(number);
//         }
//     }
//     return tempArr
// }

// const output=filterNumber(arr);
// console.log(output);