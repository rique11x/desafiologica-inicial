let altura= document.getElementById("altura1")
let peso= document.getElementById("peso")   
let BotaoCalc= document.getElementById("calc")
let BotaoLimp= document.getElementById("limp")
let BotaoLimpar=document.getElementById("limp")

    BotaoCalc.addEventListener("click",function(){
        let resp=document.getElementById("resp")
        let Altura= Number(altura.value) /100;
        let Peso= Number(peso.value);
        let IMC = Peso / (Altura*Altura);
        
        
            if(IMC<18.5){
               resp.innerHTML = `Seu IMC é ${IMC.toFixed(2)} Você esta abaixo do peso`;
            
             }else if(IMC<25){
                resp.innerHTML=`seu IMC é ${IMC.toFixed(2)}.Você esta com peso normal`;  

             }else if( IMC<30){
                resp.innerHTML=`Seu IMC é ${IMC.toFixed(2)}Você esta com sobrepeso`;

             }else if(IMC<35){
                resp.innerHTML=`Seu IMC é ${IMC.toFixed(2)} Você esta com obesidade grau 1 `;

             }else if(IMC<40){
                resp.innerHTML=`Seu IMC é ${IMC.toFixed(2)}Você esta com obesidade grau 2`;

             }else{
                resp.innerHTML=`Seu IMC é ${IMC.toFixed(2)}Você esta com obesidade grau 3`;
             }

  
      });

    BotaoLimpar.addEventListener("click", function(){
         altura.value="";
         peso.value="";
         resp.innerHTML="O resultado vai aparecer aqui";
        
    })