let alunos=[
    {nome:"Henrique", nota:10},
    {nome:"Aysha", nota:9},
    {nome:"gaby", nota:9}
];

    function VerificarAluno(aluno){     
        if(aluno.nota>=7){
            return aluno.nome + " foi aprovado(a) ";


        }else{
        return aluno.nome + " foi rerpovado(a) ";
        }
    }
    for (let aluno of alunos){
        console.log(VerificarAluno(aluno));
    }