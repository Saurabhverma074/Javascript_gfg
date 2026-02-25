      // first class function
// function wrapper(){
//     return "welcome to gfg";
// }

     // Higher Order Function
// function greetMessage(){
//     console.log("Prakash",wrapper());
// }

// greetMessage(wrapper);


 // HOF ->higher order function
// function displayMessage(){
//     return function(){
//         console.log("hello from the inner function");
//     }
// }

// const output=displayMessage();
// output();



// const arr=[1,2,3,4,5];
 
// function squareOfNumber(arr){
//     let squareNumber=[];
//     for(let number of arr){
//         squareNumber.push(number**2);
//     }
//     return squareNumber;
// }

// const output=squareOfNumber(arr);
// console.log(output);



function calculatePower(wrapper, arr) {
    const tempArr = [];
    for (let number of arr) {
        tempArr.push(wrapper(number));
    }
    return tempArr;
}

function square(number) {
    return number ** 2;
}

function cube(number) {
    return number ** 3;
}

const arr = [1, 2, 3, 4, 5];

const squaredNumbers = calculatePower(square, arr);
console.log(squaredNumbers); // Output: [1, 4, 9, 16, 25]

const cubedNumbers = calculatePower(cube, arr);
console.log(cubedNumbers); // Output: [1, 8, 27, 64, 125]