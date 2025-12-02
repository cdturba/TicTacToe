// Importing tools to be used by the game.
import {useState} from 'react';

// Function that defines what each individual square is in the Tic-Tac-Toe game.
function Square({value, onSquareClick}) {
  // Building the square that is output by Square().
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

// Function that defines what the board is in the Tic-Tac-Toe game.
function Board({xIsNext, squares, onPlay}) {
  // Function that handles when the user clicks on a square.
  function handleClick(index) {
    // If the square has already been clicked or the game is over, do not update the square.
    if (squares[index] || calculateWinner(squares)) {
      return;
    }

    // State that creates a copy of squares to mutate while processing click.
    const nextSquares = squares.slice();

    // If X is the next to play, fill square with X. If not, fill it with O.
    if (xIsNext==true) {
      nextSquares[index] = "X";
    } else {
      nextSquares[index] = "O";
    }

    // Passes nextSquares to onPlay prop to be handled in Game();
    onPlay(nextSquares);
  }

  // Variable that holds the current player who has won the game (null, X, or O).
  const winner = calculateWinner(squares);
  let status;
  // If there is a winner, display the winner text. If not, display the next player text.
  if (winner) {
    status = "Winner: " + winner;
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }

  // Building the board that is output by Board().
  return (
  <>
    <div className="status">{status}</div>
    <div className="board-row">
      <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
      <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
      <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
    </div>
    <div className="board-row">
      <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
      <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
      <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
    </div>
    <div className="board-row">
      <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
      <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
      <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
    </div>
  </>
  )
}

// Main function (default) available to other files that defines the creation of the Tic-Tac-Toe game.
export default function Game() {
  // State that defines whether X is the next player or not.
  const [xIsNext, setXIsNext] = useState(true);

  // State that defines the history of the Tic-Tac-Toe game.
  const [history, setHistory] = useState([Array(9).fill(null)]);

  // State that defines the current move that the Tic-Tac-Toe game is viewing.
  const [currentMove, setCurrentMove] = useState(0);

  // Variable that defines the current set of values that occupies the game squares.
  const currentSquares = history[currentMove];

  // Function that will be called by Board() to update the game. Updates history array, the current move the viewer is on, and the next player value.
  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
    setXIsNext(!xIsNext);
  }

  // Function that will be called by moves when a move button is clicked. Changes game board to the intended move and sets xIsNext to the proper value.
  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
    setXIsNext(nextMove % 2 === 0);
  }

  // Variable that creates a list of move buttons that change the viewer when clicked.
  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = "Go to move #" + move;
    } else {
      description = 'Go to game start';
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  // Building the game that is output by Game().
  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay}/>
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  );
}

// Function that defines the current winner.
function calculateWinner(squares) {
  // Array that holds all of the winning board states.
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];

  // For loop that checks through all of the winning board states.
  for (let i = 0; i < lines.length; i++) {
    // Array that holds the indexes of the squares to be checked.
    const [a, b, c] = lines[i];

    // If the values of the squares included in the winning board state are not null and are all the same, return the winning value.
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }

  // Return no winning value.
  return null;
}