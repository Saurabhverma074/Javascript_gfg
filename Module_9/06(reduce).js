const arr=[1,2,3,4,5];

const reducerFun=(acc,cur)=>{
    return acc+cur;
}

const output=arr.reduce(reducerFun,0);
console.log(output);