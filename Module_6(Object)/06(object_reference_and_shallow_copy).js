/**
 * Object Reference and Shallow Copy
 */

const person1={
    name:"prakash",
    age:101,
    address:{
        city:"mumbai",
        state:"MH"
    }
}


const person2=Object.assign({},person1);
console.log(person2);
person2.name="Ashish";

person2.address.city="lucknow";

console.log(person2);
console.log(person1);












// console.log(person1);

// const person2=person1;

// person2.name="saurabh";
// console.log(person1);
// console.log(person2);