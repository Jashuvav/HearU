import { useRef, useState } from "react";

const TRACK_LENGTH = 20;

export default function Racing() {
  const [positions, setPositions] = useState([0, 0]);
  const [winner, setWinner] = useState<string | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  function startRace() {
    setPositions([0, 0]);
    setWinner(null);
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setPositions(prev => {
        const next = [
          Math.min(prev[0] + Math.floor(Math.random() * 2), TRACK_LENGTH - 1),
          Math.min(prev[1] + Math.floor(Math.random() * 2), TRACK_LENGTH - 1)
        ];
        if (next[0] === TRACK_LENGTH - 1 && !winner) setWinner("Car 1");
        if (next[1] === TRACK_LENGTH - 1 && !winner) setWinner("Car 2");
        if (next[0] === TRACK_LENGTH - 1 || next[1] === TRACK_LENGTH - 1) {
          if (intervalRef.current) clearInterval(intervalRef.current);
        }
        return next;
      });
    }, 200);
  }

  function resetRace() {
    setPositions([0, 0]);
    setWinner(null);
    if (intervalRef.current) clearInterval(intervalRef.current);
  }

  return (
    <div className="max-w-xl mx-auto py-16 px-4 text-center">
      <h1 className="font-heading font-bold text-4xl mb-6 text-coral">Racing Game</h1>
      <div className="mb-8 text-lg text-muted-foreground">Click Start to race two cars! First to finish wins.</div>
      <div className="space-y-4 mb-6">
        {[0, 1].map(car => (
          <div key={car} className="flex items-center">
            <span className="mr-2 font-bold">Car {car + 1}</span>
            <div className="flex-1 flex">
              {[...Array(TRACK_LENGTH)].map((_, idx) => (
                <span
                  key={idx}
                  className={`inline-block w-6 h-6 rounded-full ${positions[car] === idx ? (car === 0 ? "bg-coral" : "bg-primary") : "bg-secondary/20"}`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mb-4">
        <button className="px-6 py-2 bg-coral text-white rounded font-bold mr-2" onClick={startRace} disabled={!!winner}>Start Race</button>
        <button className="px-6 py-2 bg-secondary text-white rounded font-bold" onClick={resetRace}>Reset</button>
      </div>
      {winner && <div className="text-xl font-bold text-green-600">{winner} wins!</div>}
    </div>
  );
}
