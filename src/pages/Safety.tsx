import { PageLayout } from "@/components/layouts/page-layout";
import { useState } from "react";

export default function Safety() {
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const questions = [
    { q: "Should you share your password with anyone?", a: "No" },
    { q: "Is it safe to meet strangers alone from the internet?", a: "No" },
    { q: "What should you do if you feel unsafe?", a: "Tell someone" },
  ];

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
    <PageLayout>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-secondary/10 p-6">
        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-10 text-center">
          <h1 className="text-4xl font-heading font-bold text-primary mb-4">Safety & Security</h1>
          <p className="text-lg text-muted-foreground mb-8">Your safety is our top priority. We use verified profiles, secure video calls, and parental controls to ensure a safe environment for all users. Our team actively monitors the platform and provides resources for safe online interactions.</p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
            <li><span className="font-semibold text-primary">Verified Users:</span> All profiles are verified for authenticity.</li>
            <li><span className="font-semibold text-primary">Secure Video Calls:</span> All calls are encrypted and private.</li>
            <li><span className="font-semibold text-primary">Parental Controls:</span> Parents can monitor and manage child accounts.</li>
            <li><span className="font-semibold text-primary">Support Team:</span> Our team is available 24/7 for any safety concerns.</li>
          </ul>
          <div className="mt-10 p-6 bg-secondary/20 rounded-xl shadow-card-lg mb-6">
            <h2 className="font-bold text-2xl mb-2">Safety Tips</h2>
            <ul className="list-disc pl-6 space-y-1 text-left">
              <li>Never share personal information with strangers</li>
              <li>Report any suspicious activity immediately</li>
              <li>Use parental controls for children and teens</li>
            </ul>
          </div>
          <div className="mt-10 p-6 bg-white rounded-xl shadow-card-lg">
            <h2 className="font-bold text-xl mb-4">Test Your Safety Knowledge!</h2>
            {!showResult ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="text-lg mb-2">{questions[step].q}</div>
                <input
                  className="border rounded px-4 py-2 w-full"
                  value={answer}
                  onChange={e => setAnswer(e.target.value)}
                  placeholder="Your answer"
                  required
                />
                <button type="submit" className="bg-primary text-white px-6 py-2 rounded font-bold">Submit</button>
              </form>
            ) : (
              <div className="text-xl font-bold">Your score: {score} / {questions.length}</div>
            )}
          </div>
          <div className="flex justify-center gap-4">
            <a href="/support" className="px-6 py-3 bg-coral text-white rounded-xl font-bold shadow hover:bg-coral-dark transition">Contact Support</a>
            <a href="/about" className="px-6 py-3 bg-primary text-white rounded-xl font-bold shadow hover:bg-primary-dark transition">Learn More</a>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
