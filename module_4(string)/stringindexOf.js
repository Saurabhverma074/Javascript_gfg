// const displayMessage="I am A mentor OF all of them";

// console.log(displayMessage.indexOf("a"));
//console.log(displayMessage.indexOf("a",4));

// function findCharacter(text,char){

//     const index=text.indexOf(char);
//     return index;
// }

//using arrow function
const findCharacter=(text,char)=>text.indexOf(char)===-1?"char not found":"char found in the string";

const result=findCharacter("I am a Mentor at GeeksforGeeks","a");
console.log(result);