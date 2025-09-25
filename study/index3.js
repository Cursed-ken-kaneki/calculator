const textarea=document.getElementById("text-area");
const plusbtn=document.getElementById("plus-btn");
const tulemus=document.getElementById("tulemus");


plusbtn.addEventListener('click', function () {
    let numbers=textarea.value;
    let string_list=numbers.split(",");
    let number_list = string_list.map(Number);
    tulemus.textContent=number_list.reduce((a,b)=> a+b)
})