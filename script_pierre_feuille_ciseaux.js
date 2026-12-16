document.addEventListener("DOMContentLoaded", () => {
  const TARGET_SCORE = 5;
  const OPTIONS = ["pierre", "feuille", "ciseaux"];
  const LABELS = {
    pierre: "Pierre",
    feuille: "Feuille",
    ciseaux: "Ciseaux",
  };

  let playerScore = 0;
  let computerScore = 0;
  let drawScore = 0;
  let roundCount = 0;

  const playerScoreEl = document.getElementById("player-score");
  const computerScoreEl = document.getElementById("computer-score");
  const drawScoreEl = document.getElementById("draw-score");
  const choiceBtns = document.querySelectorAll(".choice-btn");
  const resultBox = document.getElementById("round-result");
  const summaryEl = document.getElementById("choices-summary");
  const outcomeEl = document.getElementById("outcome-text");
  const resetBtn = document.getElementById("reset-btn");
  const historyList = document.getElementById("history-list");

  const getWinner = (player, computer) => {
    if (player === computer) return "draw";
    if (
      (player === "pierre" && computer === "ciseaux") ||
      (player === "feuille" && computer === "pierre") ||
      (player === "ciseaux" && computer === "feuille")
    ) {
      return "win";
    }
    return "lose";
  };

  const updateScores = () => {
    playerScoreEl.textContent = String(playerScore);
    computerScoreEl.textContent = String(computerScore);
    drawScoreEl.textContent = String(drawScore);
  };

  const setButtonsDisabled = (disabled) => {
    choiceBtns.forEach((btn) => {
      btn.disabled = disabled;
    });
  };

  choiceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (playerScore >= TARGET_SCORE || computerScore >= TARGET_SCORE) return;

      const playerChoice = btn.dataset.choice;
      const computerChoice = OPTIONS[Math.floor(Math.random() * OPTIONS.length)];
      const result = getWinner(playerChoice, computerChoice);
      roundCount += 1;

      summaryEl.textContent = `Vous : ${LABELS[playerChoice]} — Ordinateur : ${LABELS[computerChoice]}`;
      outcomeEl.className = "outcome-text";

      let outcomeLabel = "";
      if (result === "win") {
        playerScore += 1;
        outcomeLabel = "Manche gagnée !";
        outcomeEl.classList.add("win");
      } else if (result === "lose") {
        computerScore += 1;
        outcomeLabel = "Manche perdue.";
        outcomeEl.classList.add("lose");
      } else {
        drawScore += 1;
        outcomeLabel = "Égalité.";
        outcomeEl.classList.add("draw");
      }

      if (playerScore === TARGET_SCORE) {
        outcomeLabel = "Victoire finale ! Vous avez atteint 5 points.";
        setButtonsDisabled(true);
      } else if (computerScore === TARGET_SCORE) {
        outcomeLabel = "Défaite finale : l'ordinateur a atteint 5 points.";
        setButtonsDisabled(true);
      }

      outcomeEl.textContent = outcomeLabel;
      resultBox.classList.remove("pop");
      void resultBox.offsetWidth;
      resultBox.classList.add("pop");

      const li = document.createElement("li");
      li.textContent = `Manche ${roundCount} : ${LABELS[playerChoice]} vs ${LABELS[computerChoice]} → ${outcomeLabel}`;
      historyList.prepend(li);

      updateScores();
    });
  });

  resetBtn.addEventListener("click", () => {
    playerScore = 0;
    computerScore = 0;
    drawScore = 0;
    roundCount = 0;
    updateScores();
    setButtonsDisabled(false);
    summaryEl.textContent = "Choisissez une option pour démarrer la manche.";
    outcomeEl.textContent = "";
    outcomeEl.className = "outcome-text";
    historyList.innerHTML = "";
  });
});
