  

  let a=document.getElementById("button");
  a.addEventListener("click",function(){
   const t=document.getElementById("total-amount");
    const p=document.getElementById("principal");
    const r=document.getElementById("rate");
    const tim=document.getElementById("time");


let prin=Number(p.value);
let rate=Number(r.value);
let time=Number(tim.value);
const res=prin*rate*time/100;


t.textContent = new Intl.NumberFormat('en-IN',{
    style:"currency",
    currency:"INR"
}).format(res);
  })