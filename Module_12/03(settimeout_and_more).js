// function greet(){
//     console.log('Good Morning')
// };

// setTimeout(greet,1000*2);


let setTimeoutId=setTimeout(function(){
    console.log('will i be executed');
},1000);

clearTimeout(setTimeoutId);