const readlinesync=require("readline-sync");

const userName = readlinesync.question("May I kNOW YOUR NAME ? ");

const userAge =readlinesync.question("May I know your age....");

console.log(typeof userAge);

// console.log(userName);

console.log(`Welcome ${userName} to my portal`);

// console.log("Thank you for letting us Know your age...");


const yearOfBirth=2025-userAge;
console.log(`You were born in the year ${yearOfBirth}`);
