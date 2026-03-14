const display=document.querySelector(".display");
const botoes=document.querySelectorAll(".botoess input");

       
    botoes.forEach(botao=>{  // percorre todos os botões da calculadora
        botao.addEventListener("click",()=>{
             

            if(botao.value==="c"){
                display.value="";


            }else if(botao.value==="="){   
                display.value=eval(display.value);   

            }else{
                display.value+=botao.value;
            }
               
        });
    });



     






    
    
