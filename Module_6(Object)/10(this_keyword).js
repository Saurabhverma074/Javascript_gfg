// const obj={
//     name:"sauy",
//     displayMessage:function(){
//        // console.log("hello");
//        //console.log(this)
//        console.log("Hello "+this.name);  //Implicit binding
//     },
// };

// obj.displayMessage();



const user1={
    name:"Saurabh",
    showName:function(){
      console.log(this.name);  
    },
};

const user2={
    name:"2Saurabh",
    showName:function(){
      console.log(this.name);  
    },
};

const user3={
    name:"3Saurabh",
    showName:function(){
      console.log(this.name);  
    },
};

user1.showName();
user2.showName();
user3.showName();

