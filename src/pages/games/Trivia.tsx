import { useState } from "react";

const questions = [
	{ q: "What year did World War II end?", a: "1945" },
	{ q: "Who wrote 'Romeo and Juliet'?", a: "William Shakespeare" },
	{ q: "What is the capital of France?", a: "Paris" },
];

export default function Trivia() {
	const [step, setStep] = useState(0);
	const [answer, setAnswer] = useState("");
	const [score, setScore] = useState(0);
	const [showResult, setShowResult] = useState(false);

	function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		if (answer.trim().toLowerCase() === questions[step].a.toLowerCase()) {
			setScore(score + 1);
		}
		setAnswer("");
		if (step < questions.length - 1) {
			setStep(step + 1);
		} else {
			setShowResult(true);
		}
	}

	return (
		<div className="max-w-xl mx-auto py-16 px-4 text-center bg-gradient-to-br from-coral/10 to-secondary/10 rounded-2xl shadow-xl">
			<h1 className="font-heading font-bold text-4xl mb-6 text-coral">
				Trivia Challenge
			</h1>
			<div className="mb-8 text-lg text-muted-foreground">
				Test your knowledge across generations!
			</div>
			{!showResult ? (
				<form onSubmit={handleSubmit} className="space-y-6">
					<div className="text-xl font-bold mb-4 bg-secondary/20 rounded p-4">
						{questions[step].q}
					</div>
					<input
						className="border-2 border-coral rounded px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-coral"
						value={answer}
						onChange={(e) => setAnswer(e.target.value)}
						placeholder="Your answer"
						required
					/>
					<button
						type="submit"
						className="bg-coral text-white px-6 py-2 rounded font-bold shadow hover:bg-coral-dark transition"
					>
						Submit
					</button>
				</form>
			) : (
				<div className="text-2xl font-bold text-green-600">
					Your score: {score} / {questions.length}
				</div>
			)}
		</div>
	);
}
