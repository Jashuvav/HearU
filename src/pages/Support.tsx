import { PageLayout } from "@/components/layouts/page-layout";
import { useState } from "react";

function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const winner = calculateWinner(board);

  function handleClick(i: number) {
    if (board[i] || winner) return;
    const newBoard = board.slice();
    newBoard[i] = xIsNext ? "X" : "O";
    setBoard(newBoard);
    setXIsNext(!xIsNext);
  }

  function resetGame() {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  }

  return (
    <div className="my-8">
      <h2 className="font-bold text-xl mb-2">Tic Tac Toe</h2>
      <div className="grid grid-cols-3 gap-2 w-48 mx-auto mb-4">
        {board.map((cell, i) => (
          <button
            key={i}
            className="w-14 h-14 text-2xl font-bold bg-white border-2 border-primary rounded shadow hover:bg-primary/10 transition"
            onClick={() => handleClick(i)}
          >
            {cell}
          </button>
        ))}
      </div>
      <div className="mb-2 text-lg font-bold">
        {winner ? `Winner: ${winner}` : board.every(Boolean) ? "Draw!" : `Next: ${xIsNext ? "X" : "O"}`}
      </div>
      <button className="px-4 py-2 bg-primary text-white rounded" onClick={resetGame}>Restart</button>
    </div>
  );
}

function calculateWinner(squares: Array<string | null>) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

export default function Support() {
  const [showFAQ, setShowFAQ] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const faqs = [
    { q: "How do I start a video call?", a: "Go to your dashboard and click 'Start Video Call' next to your match." },
    { q: "How do I report a safety issue?", a: "Use the 'Report' button on any profile or contact support directly." },
    { q: "Can I play games with my match?", a: "Yes! Visit the Games section and invite your match to play together." },
  ];

  function handleFeedback(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setFeedback("");
  }

  return (
    <PageLayout>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-secondary/10 p-6">
        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-10 text-center">
          <h1 className="text-4xl font-heading font-bold text-primary mb-4">Support</h1>
          <p className="text-lg text-muted-foreground mb-6">Need help? Our support team is here for you 24/7. Reach out for any questions, technical issues, or safety concerns.</p>
          <ul className="text-left text-base text-muted-foreground space-y-3 mb-6">
            <li><span className="font-semibold text-primary">Email Support:</span> support@generationsconnect.com</li>
            <li><span className="font-semibold text-primary">Help Center:</span> Browse FAQs and guides for quick answers.</li>
            <li><span className="font-semibold text-primary">Safety Hotline:</span> Call us anytime for urgent safety issues.</li>
          </ul>
          <button className="mb-6 px-4 py-2 bg-secondary text-white rounded" onClick={() => setShowFAQ(!showFAQ)}>
            {showFAQ ? "Hide FAQ" : "Show FAQ"}
          </button>
          {showFAQ && (
            <div className="text-left mb-6">
              <h2 className="font-bold text-xl mb-2">Frequently Asked Questions</h2>
              <ul className="space-y-2">
                {faqs.map((faq, idx) => (
                  <li key={idx}>
                    <span className="font-semibold">Q: {faq.q}</span>
                    <br />
                    <span className="ml-2">A: {faq.a}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <form onSubmit={handleFeedback} className="mb-6">
            <h2 className="font-bold text-xl mb-2">Send Us Your Feedback</h2>
            <textarea
              className="border rounded px-4 py-2 w-full mb-2"
              value={feedback}
              onChange={e => setFeedback(e.target.value)}
              placeholder="Type your feedback here..."
              required
            />
            <button type="submit" className="bg-primary text-white px-6 py-2 rounded font-bold">Submit</button>
          </form>
          {submitted && <div className="text-green-600 font-bold mb-4">Thank you for your feedback!</div>}
          <TicTacToe />
          <div className="flex justify-center gap-4 mt-8">
            <a href="mailto:support@generationsconnect.com" className="px-6 py-3 bg-coral text-white rounded-xl font-bold shadow hover:bg-coral-dark transition">Email Us</a>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
