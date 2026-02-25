
// let arr1=[1,2,3];
// let arr2=arr1;

// console.log("Arr1 -",arr1);
// console.log("Arr2 - ",arr2);

// arr2.push(4);

// console.log("updated arr1 -",arr1);
// console.log("updated arr2 -",arr2);

// //spread Operator
// let arr3=[...arr1];
// console.log("Arr3 -",arr3);
// arr3.push(5);
// console.log("updated arr1 -",arr1);
// console.log("updated arr3 -",arr3);



let arr4=[1,2,3,4];

let arr5=[];
for(let number of arr4){
    arr5.push(number);
}

console.log("arr4 ",arr4);
console.log("arr5 ",arr5);
arr5.push(5);

console.log("updated arr4 -",arr4);
 console.log("updated arr5 -",arr5);