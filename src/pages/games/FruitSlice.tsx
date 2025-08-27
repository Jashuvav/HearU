import { useState, useRef } from "react";

const fruits = ["🍎", "🍌", "🍉", "🍊", "🍓", "🍍", "🍒", "🥝"];

function getRandomFruit() {
  return fruits[Math.floor(Math.random() * fruits.length)];
}

export default function FruitSlice() {
  const [falling, setFalling] = useState([]);
  const [score, setScore] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  function startGame() {
    setScore(0);
    setFalling([]);
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setFalling(prev => [
        ...prev,
        {
          id: Math.random().toString(36),
          fruit: getRandomFruit(),
          left: Math.random() * 80,
        },
      ]);
    }, 800);
  }

  function sliceFruit(id: string) {
    setFalling(prev => prev.filter(f => f.id !== id));
    setScore(s => s + 1);
  }

  function resetGame() {
    setScore(0);
    setFalling([]);
    if (intervalRef.current) clearInterval(intervalRef.current);
  }

  return (
    <div className="max-w-xl mx-auto py-16 px-4 text-center relative overflow-hidden" style={{height: 400}}>
      <h1 className="font-heading font-bold text-4xl mb-6 text-primary">Fruit Slice</h1>
      <div className="mb-8 text-lg text-muted-foreground">Click the falling fruits to slice them! Score as many as you can.</div>
      <div className="mb-4">
        <button className="px-6 py-2 bg-primary text-white rounded font-bold mr-2" onClick={startGame}>Start</button>
        <button className="px-6 py-2 bg-secondary text-white rounded font-bold" onClick={resetGame}>Reset</button>
      </div>
      <div className="mb-4 text-xl font-bold">Score: {score}</div>
      <div className="absolute left-0 top-0 w-full h-full pointer-events-none">
        {falling.map(fruit => (
          <button
            key={fruit.id}
            className="absolute text-4xl pointer-events-auto transition-transform duration-700 ease-linear"
            style={{ left: `${fruit.left}%`, top: `${Math.random() * 80}%` }}
            onClick={() => sliceFruit(fruit.id)}
          >
            {fruit.fruit}
          </button>
        ))}
      </div>
    </div>
  );
}
