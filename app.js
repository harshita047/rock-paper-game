let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

// generate computer random choice
const genCompChoice = () => {
  const options = ["rock", "paper", "scissor"];
  const randomInd = Math.floor(Math.random() * 3);
  return options[randomInd];
}


// draw game code
const drawGame = () => {
  msg.innerText = "Game Draw";
  msg.style.backgroundColor = "#00c0ff";
}


const showWinner = (userWin, userChoice, compChoice) => {
  if(userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    msg.innerText = `you win!🎉 your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "#00ff00";
  } else{
    compScore++;
    compScorePara.innerText = compScore;
    msg.innerText = `you lose🥺 ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "#ff0000";
  }
}


// result
const playGame = (userChoice) => {
  const compChoice = genCompChoice();
  if(userChoice === compChoice){
    drawGame();
  } else{
      let userWin = true;
      if(userChoice === "rock"){
        //scissor, paper
        userWin = compChoice === "paper" ? false : true;
      } else if(userChoice === "paper"){
        // rock, scissor
        userWin = compChoice === "scissor" ? false : true;
      } else {
        //  paper, scissor
        userWin = compChoice === "rock" ? false : true;
      }
      showWinner (userWin, userChoice, compChoice);
    }
};

// user choice
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});