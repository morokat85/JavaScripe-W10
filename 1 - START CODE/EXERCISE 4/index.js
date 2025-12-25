// SECRET CODE ---------------------------------------------------------
const SECRET_CODE = 2359;
let chancesRemaining = 3;

// DOM ELEMENTS --------------------------------------------------------
const passwordView = document.getElementById("passwordView");
const lostView = document.getElementById("lostView");
const wonView = document.getElementById("wonView");

const checkButton = document.getElementById("checkButton");
const tryAgainButton = document.getElementById("tryAgainButton");

const passwordInput = document.getElementById("passwordInput");
const instructionLabel = document.getElementById("instructionLabel");

// EVENTS --------------------------------------------------------------
checkButton.addEventListener("click", handleCheck);
tryAgainButton.addEventListener("click", showGame);
passwordInput.addEventListener("keypress", handleEnterPassword);

// HELPERS -------------------------------------------------------------
function hide(element) {
  element.style.display = "none";
}

function show(element) {
  element.style.display = "block";
}

// SHOW PASSWORD VIEW --------------------------------------------------
function showGame() {
  show(passwordView);
  hide(lostView);
  hide(wonView);

  passwordInput.value = "";
  instructionLabel.textContent =
    "Enter your code (You can try " + chancesRemaining + " times only !)";
}

// SHOW WIN VIEW -------------------------------------------------------
function showWin() {
  hide(passwordView);
  hide(lostView);
  show(wonView);
}

// SHOW LOST VIEW ------------------------------------------------------
function showLost() {
  hide(passwordView);
  hide(wonView);
  show(lostView);
}

// MAIN GAME LOGIC -----------------------------------------------------
function handleCheck() {
  const passwordEntered = passwordInput.value;

  // CORRECT CODE
  if (Number(passwordEntered) === SECRET_CODE) {
    showWin();
    return;
  }

  // WRONG CODE
  chancesRemaining--;

  showLost();

  // NO CHANCES LEFT
  if (chancesRemaining <= 0) {
    tryAgainButton.style.display = "none";
  } else {
    tryAgainButton.style.display = "inline-block";
    tryAgainButton.textContent =
      "Try again (" + chancesRemaining + ")";
  }
}

// ENTER KEY SUPPORT ---------------------------------------------------
function handleEnterPassword(event) {
  if (event.key === "Enter") {
    handleCheck();
  }
}

// INITIAL STATE -------------------------------------------------------
showGame();
