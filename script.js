const p=document.querySelector('p');
const character="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

const text=p.innerText;

let iteration=0;
let intervall=null;




function randomText(){


    
    const str= text.split("").map((char,index)=>{

        if(index<iteration){
            return char;
        }

        return character.split("")[Math.floor(Math.random()*52)]
    }) .join("");

    // now put random string on p tag

    p.innerText=str;

    iteration +=0.1;

    if(iteration>=text.length){
        clearInterval(intervall);
    }


}// function randomText ends here


p.addEventListener('mouseenter',function(){

    iteration=0;
    clearInterval(intervall);
    intervall=setInterval(randomText,50);

});



