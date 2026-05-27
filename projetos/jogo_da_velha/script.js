//estado que o jogo está, representado por um array de 9 posições
let estadoJogo = ["", "", "", "", "", "", "", "", ""];
//armazena qual jogador está jogando, começa pelo X
let jogadorAtual = "X";
//armazena se o jogo ainda está acontecendo ou se já terminou
let jogoAtivo = false;
//indica o modo do jogo (2 jogadores ou contra o computador)
let modoDeJogo = ""; 

//função para escolher o modo de jogo
function escolherModo(modo) {
    modoDeJogo = modo;
    reiniciarJogo(); //reinicia o jogo para começar uma nova partida nesse modo
}

//essa função limpa o tabuleiro, reseta o jogador e oculta o botão de reiniciar o jogo
function reiniciarJogo() {
    estadoJogo = ["", "", "", "", "", "", "", "", ""]; //limpa as jogadas
    jogadorAtual = "X"; //começa sempre pelo jogador X
    jogoAtivo = true; //ativa o jogo
    //limpa o o conteúdo de cada célula
    document.querySelectorAll(".celula").forEach(celula => celula.textContent = "");
    mostrarMensagem(""); //limpa qualquer msg que foi exibida no último jogo
    document.getElementById("botao-reiniciar").style.display = "none"; //esconde o botão de reiniciar
    mostrarMensagem(`É a vez do jogador ${jogadorAtual} jogar`); //mostra a msg incial de quem começa jogando

}

//função para mostrar as msg no elemento com id 'mensagem'
function mostrarMensagem(texto) {
    document.getElementById("mensagem").textContent = texto;
}

//função para o computador fazer sua jogada
function jogadaComputador() {
    //Tenta vencer o jogo se tiver alguma jogada possível
    for (let i = 0; i < estadoJogo.length; i++) {
        //verifica se a célula está vazia (ainda não foi jogada)
        if (estadoJogo[i] === "") {
            //simula uma jogada para o computador nessa posição
            estadoJogo[i] = "O";
            //verifica se essa jogada faria o computador vencer
            if (verificarSeVence("O")) {
                //se vencer, realixza a joga e insere o O na célula
                document.querySelector(`.celula[data-indice="${i}"]`).textContent = "O";
                //verifica o vencedor e termina a jogada
                verificarVencedor();
                return;
            }
            //se não vencer, desfaz a simulação (volta a célula para vazia)
            estadoJogo[i] = "";
        }
    }

    //Se não puder vencer, tenta impedir que o outro jogador vença
    for (let i = 0; i < estadoJogo.length; i++) {
        //verifica se a célula está vazia
        if (estadoJogo[i] === "") {
            //simula uma jogada para o jogador X nessa posição
            estadoJogo[i] = "X";
            //verifica se essa jogada faria o jogador X vencer
            if (verificarSeVence("X")) {
                //se sim, o computador joga nessa posição para bloquear
                estadoJogo[i] = "O";
                document.querySelector(`.celula[data-indice="${i}"]`).textContent = "O";
                verificarVencedor();
                return;
            }
            //se não venceria, desfaz a simulação
            estadoJogo[i] = "";
        }
    }

    //Se não houver jogadas para vencer ou bloquear, jogar no centro se ele estiver livre
    if (estadoJogo[4] === "") {
        estadoJogo[4] = "O"; //marca o centro
        document.querySelector(`.celula[data-indice="4"]`).textContent = "O"; //atualiza o tabuleiro com o O 
        //marcado no centro
        verificarVencedor();
        return;
    }

    //Se o centro estiver ocupado, tenta jogar em algum dos cantos disponíveis
    const cantos = [0, 2, 6, 8]; //indices das células que são os cantos do tabuleiro
    for (let i of cantos) {
        if (estadoJogo[i] === "") {
            estadoJogo[i] = "O"; //marca o canto
            document.querySelector(`.celula[data-indice="${i}"]`).textContent = "O"; //atualiza o tabuleiro com o O 
            //marcado em algum dos cantos
            verificarVencedor();
            return;
        }
    }

    //Se não tiver mais nenhuma jogada estratégica, joga na primeira célula disponível
    for (let i = 0; i < estadoJogo.length; i++) {
        if (estadoJogo[i] === "") {
            estadoJogo[i] = "O"; //marca a célula
            document.querySelector(`.celula[data-indice="${i}"]`).textContent = "O"; //atualiza o tabuleiro com o O 
            //marcado na primeira célula disponível
            verificarVencedor();
            return;
        }
    }
}

//função que define todas as combinações possíveis para ocorrer a vitória
function verificarSeVence(simbolo) {
    const combinacoes = [
        [0, 1, 2], //linha de cima
        [3, 4, 5], //linha do meio
        [6, 7, 8], //linha de baico
        [0, 3, 6], //coluna da esquerda
        [1, 4, 7], //coluna do centro
        [2, 5, 8], //coluna da direita
        [0, 4, 8], //diagonal principal
        [2, 4, 6] //diagonal secundária
    ];

    //verifica se alguma dessas combinações tem o mesmo símbolo em todas as posições
    return combinacoes.some(([a, b, c]) => {
        //retorna true se as três posições da combinação for igual ao símbolo informado
        return estadoJogo[a] === simbolo &&
            estadoJogo[b] === simbolo &&
            estadoJogo[c] === simbolo;
    });
}

//função para verificar se alguém venceu ou se teve empate
function verificarVencedor() {
    const combinacoes = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], //linhas
        [0, 3, 6], [1, 4, 7], [2, 5, 8], //colunas
        [0, 4, 8], [2, 4, 6] //diagonais
    ];

    //percorre todas as combinações possíveis
    for (const [a, b, c] of combinacoes) {
        //verifica se as três posições estão preenchidas e se possuem o mesmo símbolo (assim ocorrerá uma vitória)
        if (estadoJogo[a] && estadoJogo[a] === estadoJogo[b] && estadoJogo[a] === estadoJogo[c]) {
            //se isso acontecer, o jogo termina
            jogoAtivo = false;
            //exibe a msg informando qual jogador venceu
            mostrarMensagem(`O jogador ${estadoJogo[a]} venceu!`);
            //mostra o botão de jogar novamente
            document.getElementById("botao-reiniciar").style.display = "inline-block";
            //encerra a função para não continuar verificando o restante
            return;
        }
    }
    //se não houve vencedor e não tem mais células vazias no tabuleiro ocorreu um empate
    if (!estadoJogo.includes("")) {
        jogoAtivo = false;
        //exibe a msg de empate
        mostrarMensagem("Empate!");
        //mostra o botão de jogar novamente
        document.getElementById("botao-reiniciar").style.display = "inline-block";
    } else {
        //se ainda tiver jogo, troca o jogador da vez (X → O ou O → X)
        jogadorAtual = jogadorAtual === "X" ? "O" : "X";
        //mostra a msg indicando de quem é a vez agora
        if (jogoAtivo) {
            mostrarMensagem(`É a vez do jogador ${jogadorAtual} jogar`);
        }
        
        //se o modo de jogo for contra o computador e for a vez do computador, faz ele jogar
        if (modoDeJogo === "computador" && jogadorAtual === "O") {
            //pequeno atraso antes da jogada do computador
            setTimeout(jogadaComputador, 500);
        }
    }
}

//adiciona o evento de click em  cada célula do tabuleiro
document.querySelectorAll(".celula").forEach(celula => {
    celula.addEventListener("click", () => {
        const indice = celula.getAttribute("data-indice");

        //ignora o click se a célula já estiver preenchida ou se o jogo estiver encerrado
        if (estadoJogo[indice] !== "" || !jogoAtivo) return;

        //impede o jogador de clicar quando for a vez do computado
        if (modoDeJogo === "computador" && jogadorAtual === "O") return;

        //insere a jogada no array e no tabuleiro
        estadoJogo[indice] = jogadorAtual;
        celula.textContent = jogadorAtual;
        //verifica se a jogada terminou o jogo
        verificarVencedor();
    });
});
