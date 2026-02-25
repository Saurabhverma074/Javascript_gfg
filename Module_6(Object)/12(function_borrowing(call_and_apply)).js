// const user1={
//   name:"prakash",
//   age:90,
//   sayHi(){
//     console.log(this.name);
//   },
// };

// const user2={
//     name:"Prakash Sakari",
//     age:101,
//     sayHi(){
//     console.log(this.name);
//   },
// };

// const user3={
//     name:"Adarsh",
//     age:120,
//     sayHi(){
//     console.log(this.name);
//   },
// };

// user1.sayHi();



const user1={
  name:"prakash",
  age:90,
};

const user2={
    name:"Prakash Sakari",
    age:101,
};

const user3={
    name:"Adarsh",
    age:120,
};

// function sayHi(){
//     console.log(this.name);
//   };

// //apply call , apply and bind method

// sayHi.call(user2);  // the value of this is user1


function sayHi(degree,year){
    console.log(this.name,degree,year);
  };

 // sayHi.apply(user1,["b.tech-Ece",2020]);

 const result =sayHi.bind(user3,"B.Tech-CS",2022); 
 result();

