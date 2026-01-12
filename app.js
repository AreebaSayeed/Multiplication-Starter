const heading=document.querySelector(".heading");
const nums=document.querySelector(".input");
const button=document.querySelector(".button");
const error=document.querySelector(".error")

button.addEventListener("click",()=>{
    heading.innerHTML="";
    error.innerHTML="";
    if (!nums.value){
        error.innerHTML="Enter A Number"
        return
    }
    if (isNaN(nums.value)){
        error.innerHTML="Enter A Valid Number"
        return
    }
    if(nums.value>20){
        error.innerHTML="Please enter number within 0 to 20"
        return
    }
    for (let i=1; i<11; i++){
        heading.innerHTML+=`${nums.value} X ${i}=${nums.value*i} <br>`
    }
})