import { useState } from "react";

const cards = ["🍎", "🍌", "🍎", "🍌"];

function shuffle(array: string[]) {
  return array.sort(() => Math.random() - 0.5);
}

export default function MemoryMatch() {
  const [deck, setDeck] = useState(() => shuffle([...cards]));
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);

  function handleFlip(idx: number) {
    if (flipped.length === 2 || flipped.includes(idx) || matched.includes(idx)) return;
    setFlipped([...flipped, idx]);
    if (flipped.length === 1) {
      const first = deck[flipped[0]];
      const second = deck[idx];
      if (first === second) {
        setMatched([...matched, flipped[0], idx]);
      }
      setTimeout(() => setFlipped([]), 1000);
    }
  }

  function resetGame() {
    setDeck(shuffle([...cards]));
    setFlipped([]);
    setMatched([]);
  }

  return (
    <div className="max-w-xl mx-auto py-16 px-4 text-center bg-gradient-to-br from-secondary/10 to-coral/10 rounded-2xl shadow-xl">
      <h1 className="font-heading font-bold text-4xl mb-6 text-secondary">Memory Match</h1>
      <div className="mb-8 text-lg text-muted-foreground">Sharpen your mind and have fun with classic memory games for all ages!</div>
      <div className="grid grid-cols-4 gap-4 justify-center mb-6">
        {deck.map((card, idx) => (
          <button
            key={idx}
            className={`w-16 h-16 text-3xl rounded shadow bg-white border-2 border-secondary transition-all duration-200 ${flipped.includes(idx) || matched.includes(idx) ? "scale-105" : "bg-muted"}`}
            onClick={() => handleFlip(idx)}
            disabled={matched.includes(idx)}
          >
            {flipped.includes(idx) || matched.includes(idx) ? card : "?"}
          </button>
        ))}
      </div>
      {matched.length === deck.length && (
        <div className="mt-6 text-xl font-bold text-green-600">You matched all cards! <button className="ml-4 px-4 py-2 bg-secondary text-white rounded" onClick={resetGame}>Play Again</button></div>
      )}
    </div>
  );
}
