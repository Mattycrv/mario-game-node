const personagens = [
  { id: 1, nome: "MARIO", velocidade: 4, manobrabilidade: 3, poder: 3 },
  { id: 2, nome: "PEACH", velocidade: 3, manobrabilidade: 4, poder: 2 },
  { id: 3, nome: "YOSHI", velocidade: 2, manobrabilidade: 4, poder: 3 },
  { id: 4, nome: "BOWSER", velocidade: 5, manobrabilidade: 2, poder: 5 },
  { id: 5, nome: "LUIGI", velocidade: 3, manobrabilidade: 4, poder: 4 },
  { id: 6, nome: "DONKEY KONG", velocidade: 2, manobrabilidade: 2, poder: 5 },
];

let pontos = {
  pontosPlayer1: 0,
  pontosPlayer2: 0,
};

let player1 = personagens[Math.floor(Math.random() * personagens.length)];
let player2 = personagens[Math.floor(Math.random() * personagens.length)];

console.log(`🎮 ​O PLAYER 1 selecionou: ${player1.nome}!`);
console.log(`​🎮 ​O PLAYER 2 selecionou: ${player2.nome}!`);

function removerDuplicado() {
  if (player1.id === player2.id) {
    while (player1.id === player2.id) {
      console.log(
        "​⚠️  ​Ops... Os jogadores não podem selecionar o mesmo personagem!",
      );

      player1 = personagens[Math.floor(Math.random() * personagens.length)];
      player2 = personagens[Math.floor(Math.random() * personagens.length)];

      console.log(`🎮 ​O PLAYER 1 selecionou: ${player1.nome}!`);
      console.log(`​🎮 ​O PLAYER 2 selecionou: ${player2.nome}!`);
    }
  }

  console.log("----------------------------------");
}

removerDuplicado();

async function corrida() {
  for (round = 0; round < 5; round++) {
    await sortearBloco();
    await sortearDado();

    console.log(
      `Pontos: PLAYER 1 = ${pontos.pontosPlayer1} | PLAYER 2 = ${pontos.pontosPlayer2}`,
    );

    console.log("----------------------------------");
  }
}

async function sortearBloco() {
  const blocos = ["RETA", "CURVA", "CONFRONTO"];
  let dadoSorteado = await sortearDado();
  let sorteio = Math.random();
  let resultado;

  if (sorteio <= 0.33) {
    resultado = blocos[0];
  } else if (sorteio > 0.33 && sorteio <= 0.66) {
    resultado = blocos[1];
  } else if (sorteio > 0.66 && sorteio <= 1) {
    resultado = blocos[2];
  }

  switch (resultado) {
    case "RETA":
      console.log(
        `​​🛣️​​ ${player1.nome} e ${player2.nome} entraram em uma RETA!`,
      );
      console.log(
        `Resultado ${player1.nome}: ${dadoSorteado.dadoPlayer1}(Dado) + ${player1.velocidade}(Velocidade) = ${dadoSorteado.dadoPlayer1 + player1.velocidade}`,
      );
      console.log(
        `Resultado ${player2.nome}: ${dadoSorteado.dadoPlayer2}(Dado) + ${player2.velocidade}(Velocidade) = ${dadoSorteado.dadoPlayer2 + player2.velocidade}`,
      );
      break;

    case "CURVA":
      console.log(
        `​​🏁​ ${player1.nome} e ${player2.nome} entraram em uma CURVA!`,
      );
      console.log(
        `Resultado ${player1.nome}: ${dadoSorteado.dadoPlayer1}(Dado) + ${player1.manobrabilidade}(Manobrabilidade) = ${dadoSorteado.dadoPlayer1 + player1.manobrabilidade}`,
      );
      console.log(
        `Resultado ${player2.nome}: ${dadoSorteado.dadoPlayer2}(Dado) + ${player2.manobrabilidade}(Manobrabilidade) = ${dadoSorteado.dadoPlayer2 + player2.manobrabilidade}`,
      );
      break;

    case "CONFRONTO":
      console.log(
        `​​​​🐢​​ ${player1.nome} e ${player2.nome} entraram em um CONFRONTO!`,
      );
      console.log(
        `Resultado ${player1.nome}: ${dadoSorteado.dadoPlayer1}(Dado) + ${player1.poder}(Poder) = ${dadoSorteado.dadoPlayer1 + player1.poder}`,
      );
      console.log(
        `Resultado ${player2.nome}: ${dadoSorteado.dadoPlayer2}(Dado) + ${player2.poder}(Poder) = ${dadoSorteado.dadoPlayer2 + player2.poder}`,
      );
      break;
  }

  await pontuacao(resultado, dadoSorteado);
}

async function sortearDado() {
  let dados = {
    dadoPlayer1: Math.floor(Math.random() * 6),
    dadoPlayer2: Math.floor(Math.random() * 6),
  };

  if (dados.dadoPlayer1 === 0) {
    while (dados.dadoPlayer1 === 0) {
      dados.dadoPlayer1 = Math.floor(Math.random() * 6);
    }
  }

  if (dados.dadoPlayer2 === 0) {
    while (dados.dadoPlayer2 === 0) {
      dados.dadoPlayer2 = Math.floor(Math.random() * 6);
    }
  }

  return dados;
}

async function pontuacao(tipoBloco, dados) {
  switch (tipoBloco) {
    case "RETA":
      if (
        dados.dadoPlayer1 + player1.velocidade >
        dados.dadoPlayer2 + player2.velocidade
      ) {
        pontos.pontosPlayer1++;
      } else {
        pontos.pontosPlayer2++;
      }
      break;

    case "CURVA":
      if (
        dados.dadoPlayer1 + player1.manobrabilidade >
        dados.dadoPlayer2 + player2.manobrabilidade
      ) {
        pontos.pontosPlayer1++;
      } else {
        pontos.pontosPlayer2++;
      }
      break;

    case "CONFRONTO":
      if (
        dados.dadoPlayer1 + player1.poder >
        dados.dadoPlayer2 + player2.poder
      ) {
        if (pontos.pontosPlayer2 > 0) pontos.pontosPlayer2--;
      } else {
        if (pontos.pontosPlayer1 > 0) pontos.pontosPlayer1--;
      }
      break;
  }
}

corrida();
