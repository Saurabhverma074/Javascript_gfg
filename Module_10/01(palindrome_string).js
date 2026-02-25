const str="prakash";

// const arrOfChar=str.split("");
// const reverseChar=arrOfChar.reverse();

// // console.log(reverseChar);

// const reverseString=reverseChar.join("");
// // console.log(reverseString);

// upar sabko ek saath kar sakte hai
const reverseString=str.split("").reverse().join("");

if(str===reverseString){
    console.log("String is a Palindrome");
}
else{
    console.log("String is not a Palindrome");
}