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
  
  return {
    getPlayerName,
    getPlayerMark,
  }
}

const Game = function() {
  const board = Gameboard();
  const players = Player();

  const playerOneName = players.getPlayerName(0);
  const playerTwoName = players.getPlayerName(1);
  const playerOneMark = players.getPlayerMark(0);
  const playerTwoMark = players.getPlayerMark(1);

  let currentPlayerName = playerOneName;
  let currentPlayerMark = playerOneMark;

  const changeCurrentPlayer = () => {
    currentPlayerName = currentPlayerName === playerOneName ? playerTwoName : playerOneName;
    currentPlayerMark = currentPlayerMark === playerOneMark ? playerTwoMark : playerOneMark;
  }

  const getCurrentPlayerName = () => currentPlayerName;
  const getCurrentPlayerMark = () => currentPlayerMark;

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
      board.clearBoard();
      return;
    }

    const tie = checkTie();
    if(tie) {
      board.printBoard();
      board.clearBoard();
      return;
    }

    changeCurrentPlayer();
    printNewRound();
  }

  printNewRound();

  return {
    playRound,
    getCurrentPlayerName,
    getCurrentPlayerMark,
  }
}

const game = Game();