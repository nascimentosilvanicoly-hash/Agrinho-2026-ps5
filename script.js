document.getElementsByTagName("h1")[0].style.fontSize = "6vw";const perguntas = [

{
nivel:"🟢 Fácil",
pergunta:"♻️ O que devemos colocar na lixeira azul?",
respostas:[
{texto:"Vidro", correta:false},
{texto:"Papel", correta:true},
{texto:"Metal", correta:false},
{texto:"Orgânico", correta:false}
]
},

{
nivel:"🟢 Fácil",
pergunta:"🌎 Qual atitude ajuda o planeta?",
respostas:[
{texto:"Jogar lixo no rio", correta:false},
{texto:"Reciclar materiais", correta:true},
{texto:"Queimar plástico", correta:false},
{texto:"Desperdiçar água", correta:false}
]
},

{
nivel:"🟡 Médio",
pergunta:"☀️ Qual energia é renovável?",
respostas:[
{texto:"Gasolina", correta:false},
{texto:"Carvão", correta:false},
{texto:"Energia Solar", correta:true},
{texto:"Petróleo", correta:false}
]
},

{
nivel:"🟡 Médio",
pergunta:"💧 Como economizar água?",
respostas:[
{texto:"Fechar a torneira", correta:true},
{texto:"Banho demorado", correta:false},
{texto:"Mangueira ligada", correta:false},
{texto:"Lavar calçada", correta:false}
]
},

{
nivel:"🔴 Difícil",
pergunta:"🌱 O que significa sustentabilidade?",
respostas:[
{texto:"Usar recursos conscientemente", correta:true},
{texto:"Gastar tudo", correta:false},
{texto:"Desmatar", correta:false},
{texto:"Poluir rios", correta:false}
]
},

{
nivel:"🔴 Difícil",
pergunta:"☁️ Qual gás contribui para o efeito estufa?",
respostas:[
{texto:"CO₂", correta:true},
{texto:"Oxigênio", correta:false},
{texto:"Hélio", correta:false},
{texto:"Nitrogênio", correta:false}
]
}

];

const perguntaElemento = document.getElementById("pergunta");
const respostasElemento = document.getElementById("respostas");
const proximoBtn = document.getElementById("proximo");
const nivelElemento = document.getElementById("nivel");

let perguntaAtual = 0;
let pontos = 0;

function iniciarQuiz(){

    perguntaAtual = 0;
    pontos = 0;

    mostrarPergunta();
}

function mostrarPergunta(){

    limparTela();

    let pergunta = perguntas[perguntaAtual];

    perguntaElemento.innerHTML = pergunta.pergunta;

    nivelElemento.innerHTML = pergunta.nivel;

    pergunta.respostas.forEach(resposta => {

        const botao = document.createElement("button");

        botao.innerHTML = resposta.texto;

        botao.classList.add("btn");

        if(resposta.correta){
            botao.dataset.correta = resposta.correta;
        }

        botao.addEventListener("click", selecionarResposta);

        respostasElemento.appendChild(botao);

    });

}

function limparTela(){

    proximoBtn.style.display = "none";

    while(respostasElemento.firstChild){

        respostasElemento.removeChild(
            respostasElemento.firstChild
        );
    }

}

function selecionarResposta(e){

    const botaoSelecionado = e.target;

    const correta =
    botaoSelecionado.dataset.correta === "true";

    if(correta){

        botaoSelecionado.classList.add("correct");

        pontos++;

    }else{

        botaoSelecionado.classList.add("wrong");

    }

    Array.from(respostasElemento.children).forEach(botao => {

        if(botao.dataset.correta === "true"){

            botao.classList.add("correct");

        }

        botao.disabled = true;

    });

    proximoBtn.style.display = "block";
}

function mostrarPontuacao(){

    limparTela();

    perguntaElemento.innerHTML =
    `🎉 Você acertou ${pontos} de ${perguntas.length}!`;

    nivelElemento.innerHTML = "🌎 Fim do Quiz";

    proximoBtn.innerHTML = "Jogar Novamente 💖";

    proximoBtn.style.display = "block";
}

function proximaPergunta(){

    perguntaAtual++;

    if(perguntaAtual < perguntas.length){

        mostrarPergunta();

    }else{

        mostrarPontuacao();

    }
}

proximoBtn.addEventListener("click", () => {

    if(perguntaAtual < perguntas.length){

        proximaPergunta();

    }else{

        iniciarQuiz();

    }

});

iniciarQuiz();