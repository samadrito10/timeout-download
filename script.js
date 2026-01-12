let btn = document.querySelector("button");
let main=document.querySelector("main");
let grow=0;
let inner=document.querySelector("#internal");
let h1=document.querySelector("h1");

btn.addEventListener("click",()=>{
     btn.style.pointerEvents = 'none'

     let nums=50+Math.floor(Math.random()*50);
    console.log('Your file will be downloaded in',nums/10,'seconds');
    let interval=setInterval(()=>{
     grow++;
     inner.style.width=`${grow}%`;
     h1.innerText=`${grow}%`;
},nums);
setTimeout(()=>{
    clearInterval(interval);
    btn.innerText="Downloaded";
    btn.style.opacity="0.5";
},nums*100);
});