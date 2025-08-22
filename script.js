let countdown=document.getElementById("count");
let message="Countdown Completed! Learning never stops.";
let result=document.getElementById("result");

let index=0;
let timeLeft=5;
function start(){
    if(timeLeft >0){
        countdown.textContent=timeLeft + " Seconds left";
        timeLeft--;
        setTimeout(start,1000);
    }else{
        countdown.textContent="HII...🐵"
        type();
    }
}
function type(){
    if(index <message.length){
        result.textContent+=message.charAt(index);
        index++;
        setTimeout(type,150)
    }
}

start();
