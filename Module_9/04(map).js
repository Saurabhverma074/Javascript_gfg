const arr=[1,2,3,4,5];

function getSquares(number){
     return number**2;
}

       // using map
const output=arr.map(getSquares);

// console.log(output);
// console.log(typeof output);



// using arrow function
const squaredNumbers=arr.map((number)=>{
    return number**2;
})
console.log(squaredNumbers);




        // without map

// function squareOfNumber(arr){
//     const tempArr=[];
//     for(let number of arr){
//         tempArr.push(number**2);
//     }
//     return tempArr;
// }

// const result=squareOfNumber(arr);
// console.log(result);