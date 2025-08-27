import { useState } from "react";

export default function WordBuilder() {
  const [words, setWords] = useState<string[]>([]);
  const [input, setInput] = useState("");

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (input.trim()) {
      setWords([...words, input.trim()]);
      setInput("");
    }
  }

  return (
    <div className="max-w-xl mx-auto py-16 px-4 text-center bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl shadow-xl">
      <h1 className="font-heading font-bold text-4xl mb-6 text-primary">Word Builder</h1>
      <div className="mb-8 text-lg text-muted-foreground">Collaborate to build a story, one word at a time!</div>
      <form onSubmit={handleAdd} className="space-y-6">
        <input
          className="border-2 border-primary rounded px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primary"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add a word"
          required
        />
        <button type="submit" className="bg-primary text-white px-6 py-2 rounded font-bold shadow hover:bg-primary-dark transition">Add Word</button>
      </form>
      <div className="mt-8">
        <h2 className="font-bold text-xl mb-2">Story:</h2>
        <div className="bg-secondary/20 rounded p-4 min-h-[60px] text-lg font-mono">
          {words.length === 0 ? "Start building your story!" : words.join(" ")}
        </div>
      </div>
    </div>
  );
}
