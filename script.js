const result =document.getElementById('result')
const startButton=document.getElementById('start-button')
const stopButton=document.getElementById('stop-button')
const resetButton=document.getElementById('reset-button')
let interval;
let running=false;
let startTime=0;
let elapsedTime=0;
const pad =(num)=>num.toString().padStart(2,"O");
const padMilliSecond=(num)=>num.toString().padStart(3,"O");
startButton.addEventListener("click",()=>{
    if(!running){
        startTime=Date.now()-elapsedTime;
        running=true;
       interval= setInterval(()=>{
        elapsedTime=Date.now()-startTime;
let ms=elapsedTime%1000;
let seconds=Math.floor(elapsedTime/1000)%60;
let minutes=Math.floor(elapsedTime/6000);
result.textContent=`${pad(minutes)}:${pad(seconds)}:${padMilliSecond(ms)}`;
},10);

    }

});
stopButton.addEventListener('click',()=>{
    running=false;
    clearInterval(interval);
});
resetButton.addEventListener('click',()=>{
    running=false;
    clearInterval(interval);
    startTime=0;
    elapsedTime=0;
    result.textContent="00:00:00";
});