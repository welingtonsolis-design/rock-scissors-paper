// rock scissors paper game


function getHumanChoice() {
  return prompt("Escoge piedra papel o tijera");
  }



function getComputerChoice() {
  let computerChoice = Math.floor(Math.random()*3); // devuelve valores 0,1,2
  if (computerChoice === 0) {return "piedra"}
  if (computerChoice === 1) {return "papel"}
  if (computerChoice === 2) {return "tijera"}
  }











function playGame() {
  let humanScore = 0;
  let computerScore = 0;


  function playRound(slotHumano, slotComputadora) {
  if (slotComputadora === "piedra" && slotHumano === "tijera" ||
        slotComputadora === "tijera" && slotHumano === "papel" ||
        slotComputadora === "papel" && slotHumano === "piedra"
      ) {// gana computadora
        computerScore = computerScore + 1;
        console.log("Gana Computadora");
      }
  if (slotComputadora === "piedra" && slotHumano === "papel" ||
        slotComputadora === "tijera" && slotHumano === "piedra" ||
        slotComputadora === "papel" && slotHumano === "tijera"
      ) {// gana humano
        humanScore = humanScore +1;
        console.log("Gana Humano");
      }
  if (slotHumano === slotComputadora) {
    console.log(`Empate`);
  }
    }

for (let i=1; i<=5; i++) {

  let humanChoice = getHumanChoice().toLowerCase();
console.log(`Has escogido ${humanChoice}`);

let computerSelection=getComputerChoice();
console.log(`La computadora ha escogido ${computerSelection}`);

playRound(humanChoice,computerSelection);
}
console.log(`Tu puntuacion es ${humanScore}`);
console.log(`La puntuacion del computador es ${computerScore}`);

}


playGame();
