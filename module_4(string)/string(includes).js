
const displayMessage="I love to code in light mode";
//console.log(displayMessage.includes("light"));


// if(displayMessage.includes("light")){
//     console.log("person love code in light mode");
// }
// else{
//     console.log("person love code in dark mode");
// }


const vowels="aeiou";

for(let char of displayMessage){
    if(vowels.includes(char)){
        console.log(`${char} is vowel`);
    }
}