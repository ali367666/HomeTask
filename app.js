const num1=document.getElementById("num1");
const num2=document.getElementById("num2");
const btnBigger=document.getElementById("btnBigger");
const biggerResult=document.getElementById("biggerResult");

btnBigger.addEventListener('click',()=>{
   const n1=num1.value;
   const n2=num2.value;
   const bgr=biggerResult.value;

    if(n1>n2){
        biggerResult.textContent=`${n1} en boyukdur`
    }
    else if(n2>n1) {
        biggerResult.textContent=`${n2} en boyukdur`
    } else {
        biggerResult.textContent=`her ikisi beraberdir`
    }
})

const price=document.getElementById("price");
const discount=document.getElementById("discount");
const btnDiscount=document.getElementById("btnDiscount");
const discountResult=document.getElementById("discountResult");

btnDiscount.addEventListener('click',()=>{
      const amnt=Number(price.value);
      const dsc=Number(discount.value);

      if(amnt > 0 && dsc >= 0){
        discountResult.textContent = amnt+(amnt*dsc/100);
      }
      else if(amnt < 0){
        alert(`Mebleg menfi girile bilmez`);
      }   
})

const username=document.getElementById("username");
const btnValidate=document.getElementById("btnValidate");
const usernameResult=document.getElementById("usernameResult");

btnValidate.addEventListener('click',()=>{
      const usname=username.value;
      if(usname.length>8){
        alert(`Simvol sayi 8-den boyuk ola bilmez`);
      }
      else{
        usernameResult.textContent=usname
      }
})


const fontSelect=document.getElementById("fontSelect");
const textBox=document.getElementById("textBox");

fontSelect.addEventListener('change',()=>{
     const fnt=fontSelect.value;
     if(fnt){
        textBox.style.fontFamily=fnt;
     }
})
