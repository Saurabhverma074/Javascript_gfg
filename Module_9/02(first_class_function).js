// const greetMessage=function(){
//   console.log("hello saurabh gfg");  
// }

// greetMessage();


//02   
// function wrapper(){
//     return ("welcome to GFG");
// }

// function greetMessage(inner,name){
//     console.log(name,inner());
// }

// greetMessage(wrapper,"Saurabh ");



//03

function greetMessage(name){
    function wrapper(){
        let name="Prakash";
        console.log(name,"welcome to  gfg!!");
    }
    return wrapper;
}

const output=(greetMessage());
(output());