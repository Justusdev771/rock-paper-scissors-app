let player1Choice ="";
let player2Choice ="";
let score1 = 0;
let score2 = 0;

function
makeChoice(player,choice){
    if (player === 1) {
        player1Choice = choice;
        document.getElementById("result").textContent= "Player 1 has chosen. Waiting for Player 2...";
         } else {
        player2Choice = choice;
        document.getElementById("result").textContent = "Player 2 has chosen. Checking result...";
    }
    if (player1Choice && player2Choice) {
        determineWinner();
    }
}
function determineWinner(){
    if (player1Choice ===
        player2Choice
    ) {
        document.getElementById("result").textContent= `It's a Tie! Both chose $ {player1Choice}`;
    } else if((player1Choice === "rock" && player2Choice === "scissors") ||
    (player1Choice === "paper" && player2Choice === "rock")||
    (player1Choice === "scissors" && player2Choice === "paper")
    ) {
        document.getElementById("result").textContent = `Player 1 Wins! $
        {player1Choice} beats $ {player2Choice}`;
        score1++;

        document.getElementById("score1").textContent = score1;
        } else {
            document.getElementById("result").textContent = `Player 2 Wins! ${player2Choice} beats ${player1Choice}`;
            score2++;

            document.getElementById("score2").textContent = score2;
        }
        player1Choice = "";
        player2Choice = "";
}

function resetScore() {
    score1 = 0;
    score2 = 0;

    document.getElementById("score1").textContent = score1;

     document.getElementById("score2").textContent = score2;
     document.getElementById("result").textContent = "Scores have been reset. Waiting for choices...";
}