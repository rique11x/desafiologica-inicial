let n1=document.getElementById("n1")
let n2=document.getElementById("n2")
let n3=document.getElementById("n3")
let botao=document.getElementById("botao")
let resultado=document.getElementById("resultado")

    botao.addEventListener("click", function(){
        let inicio=Number(n1.value)
        let fim=Number(n2.value)
        let passo=Number(n3.value)
        
            if(n1.value==""||n2.value==""||n3.value==""){
                alert("ERRO:PREENCHA DA FORMA CORRETA")


            }else if(passo==0){
                 alert("ERRO:PREENCHA DA FORMA CORRETA")


            }else{
                resultado.innerText = "🏁 "
                for(let contador=inicio ;contador<=fim;contador+=passo){

                resultado.innerText+= contador + " \u{1F449} "   
            }
                resultado.innerText += "🏁"
            }
    })

    
