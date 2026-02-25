const obj={
    name:"Prakesh",
    city:"munbai"
}


const isPropertyFound="name" in obj;
//console.log(isPropertyFound);


for(let key in obj){
    //console.log(key);
    //console.log(obj[key]);
    console.log(key,obj[key]);
}