const readlineSync =require("readline-sync");
const key = readlineSync.question("what do you want to know about the mentor (name/age/city/state) - ");


const obj={
    name:"saurabh",
    age:100
}

obj.city="Mumbai";
obj.state="MH";
//console.log(obj);

console.log(obj[key]);