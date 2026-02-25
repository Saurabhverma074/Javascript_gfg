// let obj={
//     name:"saurabh",
//     address:{
//         state:"MH",
//         city:"Mumbai",
//         locality:"Santacruz"
//     },
//     courses:["HTML","CSS","JS","REACTJS","REDUX"],
// }

//let {name,address,courses}=obj;
//let {name,...rest}=obj;

// console.log(name);
// console.log(address);

// console.log(name);
// console.log(rest);


// let {name:userName}=obj;
// console.log(userName);



const employees={
    engineers:{
        em1:{
            id:1,
            name:"Saurabh",
            occupation:"Frontend Engineer"
        },
        em2:{
            id:2,
            name:"Sakshi",
            occupation:"Engineer"
        },
    },
    placement:{
        em3:{
            id:3,
            name:"jay",
            occupation:"YouTube"
        },
    },
    youtube:{
        em4:{
            id:4,
            name:"Saurabh Verma",
            occupation:"Senior Developer"
        },
    }
}

// let {engineers:{em2}}=employees;
// console.log(em2);

// let {engineers:{em2:{name,occupation}}}=employees;
// console.log(name,occupation);

let {youtube:{em4}}=employees;
console.log(em4);