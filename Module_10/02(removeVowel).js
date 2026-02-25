const string="The quick brown for jumps over the lazy dog";

function getStrWithNoVowel(str){
    const vowel=["a","e","i","o","u"];
    let result="";

    for(let char of str){
        if(!vowel.includes(char.toLowerCase())){
            result+=char;
        }
    }
    return result;
}

const updatedString=getStrWithNoVowel(string);

console.log(updatedString);