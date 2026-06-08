console.log("Hello World");

let humanScore = 0;
let computerScore = 0;
function getComputerChoice() {
    num = Math.random() *10;
    if (num >=0 && num <10/3){
        return "rock";
    }
    else if( num >=4 && num <20/3){
        return "paper";
    }
    else return "scissors";
}
rockBtn = document.createElement('button');
rockBtn.innerText = 'Rock';
document.querySelector('body').append(rockBtn);
score = document.createElement('p');
score.innerHTML =`Your score:${humanScore}  <br>    Computer score:${computerScore}`;

rockBtn.addEventListener('click',(e)=>{
    getHumanChoice(e.target.innerText);
});
paperBtn = document.createElement('button');
paperBtn.innerText = 'Paper';
document.querySelector('body').append(paperBtn);
paperBtn.addEventListener('click',(e)=>{
    getHumanChoice(e.target.innerText);
});
scissorsBtn = document.createElement('button');
scissorsBtn.innerText = 'Scissors';
document.querySelector('body').append(scissorsBtn);
scissorsBtn.addEventListener('click',(e)=>{
    
    
    getHumanChoice(e.target.innerText);
});

    
    

function getHumanChoice(choice){
   
   playRound(choice,getComputerChoice());
}
results = document.createElement('div');

document.body.append(results);
results.append(score);
para = document.createElement('p');
results.append(para);
function playRound(humanChoice,computerChoice){
   
   let hChoice = humanChoice.toLowerCase();
   
    

    if (hChoice == computerChoice){
        para.innerText = "It is Draw ! You both choosed the same item !";
        

    }
    else if ((hChoice =="rock"&& computerChoice == "paper") || (hChoice == "paper" && computerChoice == "scissors")||(hChoice == "scissors" && computerChoice == "rock")){
        para.innerText = `You lost! the ${computerChoice} is stronger than ${humanChoice} !`
        computerScore++
        score.innerHTML =`Your score:${humanScore}  <br>    Computer score:${computerScore}`;
    }
    else {
        para.innerText = `You won! the ${humanChoice} is stronger than ${computerChoice} !`;
        humanScore++;
        score.innerHTML =`Your score:${humanScore}  <br>    Computer score:${computerScore}`;
}
}


