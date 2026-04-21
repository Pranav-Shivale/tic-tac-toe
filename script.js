const Gameboard = function() {
  const rows = 3;
  const columns = 3;
  const board = [];

  const clearBoard = () => {
    for(let i = 0; i < rows; i++) {
      board[i] = [];
      for(let j = 0; j < columns; j++) {
        board[i][j] = "";
      }
    }
  }

  clearBoard();
  
  const getBoard = () => board;

  const placeMark = function(mark, row, col) {
    if(board[row][col] !== "") {
      console.log("Cannot place mark in occupied space!!");
      return false;
    }
    board[row][col] = mark;
    return true;
  }

  const printBoard = () => console.table(board);

  return {
    clearBoard,
    getBoard,
    placeMark,
    printBoard,
  }
}

const Player = function() {
  const players = [
    {
      name: "Player One",
      mark: "X",
    }, {
      name: "Player Two",
      mark: "O",
    },
  ];

  const getPlayerName = (index) => players[index].name;
  const getPlayerMark = (index) => players[index].mark;

  const changePlayerName = (index, changedName) => players[index].name = changedName; 
  
  return {
    getPlayerName,
    getPlayerMark,
    changePlayerName,
  }
}

const Game = function() {
  const board = Gameboard();
  const players = Player();

  let playerOneName = players.getPlayerName(0);
  let playerTwoName = players.getPlayerName(1);
  const playerOneMark = players.getPlayerMark(0);
  const playerTwoMark = players.getPlayerMark(1);

  let currentPlayerName = playerOneName;
  let currentPlayerMark = playerOneMark;

  const changeGamePlayerName = (index, changedName) => {
    players.changePlayerName(index, changedName);
    playerOneName = players.getPlayerName(0);
    playerTwoName = players.getPlayerName(1);
    currentPlayerName = playerOneName;
    currentPlayerMark = playerOneMark;
  }

  const changeCurrentPlayer = () => {
    currentPlayerName = currentPlayerName === playerOneName ? playerTwoName : playerOneName;
    currentPlayerMark = currentPlayerMark === playerOneMark ? playerTwoMark : playerOneMark;
  }

  const getCurrentPlayerName = () => currentPlayerName;
  const getCurrentPlayerMark = () => currentPlayerMark;

  const getGameBoard = () => board.getBoard();
  const clearGameBoard = () => board.clearBoard();

  const printNewRound = () => {
    board.printBoard();
    console.log(`${currentPlayerName}'s turn.`);
  }

  const checkWin = (currentPlayerName, currentPlayerMark) => {
    const currentBoard = board.getBoard();  

    if((currentBoard[0][0] === currentPlayerMark &&
        currentBoard[1][1] === currentPlayerMark &&
        currentBoard[2][2] === currentPlayerMark) ||

       (currentBoard[0][2] === currentPlayerMark &&
        currentBoard[1][1] === currentPlayerMark &&
        currentBoard[2][0] === currentPlayerMark)) {
        console.log(`${currentPlayerName} wins!`);
        return true;
    }

    for(let i = 0; i < 3; i++) {
      if((currentBoard[i][0] === currentPlayerMark && 
          currentBoard[i][1] === currentPlayerMark && 
          currentBoard[i][2] === currentPlayerMark) ||

         (currentBoard[0][i] === currentPlayerMark &&
          currentBoard[1][i] === currentPlayerMark &&
          currentBoard[2][i] === currentPlayerMark)
        ) {
        console.log(`${currentPlayerName} wins!`);
        return true;
      }
    }
    return false;
  }

  const checkTie = () => {
    const currentBoard = board.getBoard();
    for(let i = 0; i < 3; i++) {
      for(let j = 0; j < 3; j++) {
        if(currentBoard[i][j] === "") return false;
      }
    }
    console.log("Game tied.");
    return true;
  }
    
  const playRound = (row, col) => {
    console.log(`Placing ${currentPlayerName}'s mark in row ${row} and column ${col}...`);

    const mark = board.placeMark(currentPlayerMark, row, col);    
    if(!mark) {
      printNewRound();
      return;
    }

    const win = checkWin(currentPlayerName, currentPlayerMark);
    if(win) {
      board.printBoard();
      return "win";
    }

    const tie = checkTie();
    if(tie) {
      board.printBoard();
      return "tie";
    }

    changeCurrentPlayer();
    printNewRound();
  }

  printNewRound();

  return {
    getGameBoard,
    clearGameBoard,
    playRound,
    getCurrentPlayerName,
    getCurrentPlayerMark,
    changeGamePlayerName,
  }
}

const ScreenController = function() {
  const game = Game();

  const grid = document.querySelector(".grid");
  const turn = document.querySelector(".turn");
  const restartBtn = document.querySelector(".restart-btn");
  const playerDialog = document.querySelector("#player-dialog");
  const playerNameForm = document.querySelector(".player-name-form");
  const openDialogBtn = document.querySelector(".player-name-btn");
  const cancelBtn = document.querySelector(".cancel-btn");
  const okBtn = document.querySelector(".ok-btn");
  const playerOne = document.querySelector("#player-one");
  const playerTwo = document.querySelector("#player-two");

  turn.textContent = game.getCurrentPlayerName() + "'s turn";

  const addMark = (row, col) => {
    const checkWinOrTie = game.playRound(row, col);
    turn.textContent = game.getCurrentPlayerName() + "'s turn";
    renderCells();
    if(checkWinOrTie === "win") {
      return turn.textContent = `${game.getCurrentPlayerName()} wins!`;
    } else if(checkWinOrTie === "tie") {
      return turn.textContent = "Game tied.";
    }
  }

  const renderCells = () => {
    grid.replaceChildren();
    const currentBoard = game.getGameBoard();
    for(let i = 0; i < 3; i++) {
      for(let j = 0; j < 3; j++) {
        const cell = document.createElement("button");
        cell.classList.add("cell");
        cell.textContent = currentBoard[i][j];
        grid.appendChild(cell);

        cell.addEventListener("click", () => {
          if(currentBoard[i][j] != "") return;
          addMark(i, j);
        });
      }
    }
  }

  restartBtn.addEventListener("click", () => {
    game.clearGameBoard();
    renderCells();
    turn.textContent = game.getCurrentPlayerName() + "'s turn";
  });

  openDialogBtn.addEventListener("click", () => {
    playerDialog.showModal();
  });

  cancelBtn.addEventListener("click", (e) => {
    e.preventDefault();
    playerDialog.close();
  });

  okBtn.addEventListener("click", (e) => {
    if(playerNameForm.checkValidity()) {
      e.preventDefault();
      game.changeGamePlayerName(0, playerOne.value);
      game.changeGamePlayerName(1, playerTwo.value);
      playerDialog.close();
      turn.textContent = game.getCurrentPlayerName() + "'s turn";
    }
  });

  renderCells();

  return {
    renderCells,
  }
}

ScreenController();