// rock scissors paper game


function getHumanChoice() {
  return prompt("Escoge piedra papel o tijera");
  }



function getComputerChoice() {
  let computerChoice = Math.floor(Math.random()*3); // devuelve valores 0,1,2
  if (computerChoice === 0) {return "Piedra"}
  if (computerChoice === 1) {return "Papel"}
  if (computerChoice === 2) {return "Tijera"}
  }




function playRound(slotHumano, slotComputadora) {
  if (slotComputadora === "Piedra" && slotHumano === "Tijera" ||
        slotComputadora === "Tijera" && slotHumano === "Papel" ||
        slotComputadora === "Papel" && slotHumano === "Piedra"
      ) {// gana computadora
        console.log("Gana Computadora");
      }
  if (slotComputadora === "Piedra" && slotHumano === "Papel" ||
        slotComputadora === "Tijera" && slotHumano === "Piedra" ||
        slotComputadora === "Papel" && slotHumano === "Tijera"
      ) {// gana humano
        console.log("Gana Humano");
      }
  if (slotHumano === slotComputadora) {
    console.log(`Empate`);
  }
    }


let humanChoice = getHumanChoice();
console.log(`Has escogido ${humanChoice}`);

let computerSelection=getComputerChoice();
console.log(`La computadora ha escogido ${computerSelection}`);

playRound(humanChoice,computerSelection);



