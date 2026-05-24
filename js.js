console.log("Hello World");
function getComputerChoice() {
    num = Math.random() *10;
    if (num >=0 && num <4){
        return "rock";
    }
    else if( num >=4 && num <7){
        return "paper";
    }
    else return "scissors";
}
function getHumanChoice(choice){
   choice = prompt("What do you choose ?", "");
    return choice.toLowerCase();
}
let humanScore = 0;
let computerScore = 0;
function playRound(humanChoice,computerChoice){
    if (humanChoice == computerChoice){
        return "It is Draw ! You both choosed the same item !";
        

    }
    else if ((humanChoice =="rock"&& computerChoice == "paper") || (humanChoice == "paper" && computerChoice == "scissors")||(humanChoice == "scissors" && computerChoice == "rock")){
        return `You lost! the ${computerChoice} is stronger than ${humanChoice} !`
        computerScore++
    }
    else {
        return `You won! the ${humanChoice} is stronger than ${computerChoice} !`;
        humanScore++;
}
}
function playGame(){
    
    console.log(playRound(getHumanChoice(),getComputerChoice()));
    console.log(playRound(getHumanChoice(),getComputerChoice()));
    console.log(playRound(getHumanChoice(),getComputerChoice()));
    console.log(playRound(getHumanChoice(),getComputerChoice()));
    console.log(playRound(getHumanChoice(),getComputerChoice()));
    
}
playGame();

