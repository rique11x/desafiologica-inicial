let entrada1=document.getElementById("entrada1")
let entrada2=document.getElementById("entrada2")
const botao=document.getElementById("botao")

botao.addEventListener("click", function(){
    let NovaEntrada1=entrada1.value
    let NovaEntrada2=entrada2.value

        if(NovaEntrada1===""&& NovaEntrada2===""){
            alert("ERRO: Preencha os campos corretamente")  

        }else if(NovaEntrada1!==""&&NovaEntrada2!==""){
            alert("ERRO: preencher só um dos campos")   

        }else if(NovaEntrada1!==""){
            let c=Number(NovaEntrada1)
            let f= c*9/ 5 + 32
            entrada2.value=f



        }else{
            let f=Number(NovaEntrada2)
            let c=(f-32)*5 / 9
            entrada1.value=c

        }

            
              


        

















        })

        

    



   












