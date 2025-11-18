function guessGame() {
  
    const secretNumber = Math.floor(Math.random() * 10) + 1;
    let attempts = 0;
    
    while (attempts < 3) {

      const guess = parseInt(prompt(`Attempt ${attempts + 1}: Guess a number between 1 and 10:`), 10);
  
      if (guess === secretNumber) {
        alert("you win");
        return;
      }
      attempts++;
    }
    
    alert("game over");
  }
  
  guessGame();
  console.log("game over")