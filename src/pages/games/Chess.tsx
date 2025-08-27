import { useState } from "react";

// Simple chessboard rendering (no full chess logic)
const initialBoard = [
  ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
  ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
  ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"],
];

export default function Chess() {
  const [board, setBoard] = useState(initialBoard);
  const [selected, setSelected] = useState<[number, number] | null>(null);

  function handleCellClick(row: number, col: number) {
    if (selected) {
      // Move piece (no rules, just move)
      const newBoard = board.map(arr => arr.slice());
      newBoard[row][col] = board[selected[0]][selected[1]];
      newBoard[selected[0]][selected[1]] = "";
      setBoard(newBoard);
      setSelected(null);
    } else if (board[row][col]) {
      setSelected([row, col]);
    }
  }

  function resetBoard() {
    setBoard(initialBoard);
    setSelected(null);
  }

  return (
    <div className="max-w-2xl mx-auto py-16 px-4 text-center">
      <h1 className="font-heading font-bold text-4xl mb-6 text-primary">Chess</h1>
      <div className="mb-8 text-lg text-muted-foreground">Drag and drop pieces to play chess! (No rules enforced)</div>
      <div className="inline-block border-4 border-primary rounded-lg">
        <div className="grid grid-cols-8">
          {board.map((row, rIdx) =>
            row.map((cell, cIdx) => (
              <button
                key={rIdx + "-" + cIdx}
                className={`w-12 h-12 text-2xl font-bold ${((rIdx + cIdx) % 2 === 0 ? "bg-white" : "bg-secondary/30")}
                  ${selected && selected[0] === rIdx && selected[1] === cIdx ? "border-4 border-coral" : "border-2 border-primary"}`}
                onClick={() => handleCellClick(rIdx, cIdx)}
              >
                {cell}
              </button>
            ))
          )}
        </div>
      </div>
      <button className="mt-6 px-4 py-2 bg-primary text-white rounded" onClick={resetBoard}>Reset Board</button>
    </div>
  );
}
