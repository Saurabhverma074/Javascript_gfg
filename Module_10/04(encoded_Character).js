
const inputStr="Prakash";

const shiftByPos=2;

const getEncodedStr=(str,shiftByPos)=>{
    let encodedStr="";
    let currentPos=0;
    for(let i=0;i<str.length;i++){
       currentPos=str.charCodeAt(i);
       //console.log(currentPos);
       newPos=currentPos+shiftByPos;
       newStr=String.fromCharCode(newPos);
       //console.log(newStr);
       encodedStr+=newStr;
    }
    return encodedStr;
}

console.log(getEncodedStr(inputStr,shiftByPos));