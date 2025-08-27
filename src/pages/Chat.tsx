import React, { useState, useEffect, useRef } from "react";
import io from "socket.io-client";

const SIGNAL_SERVER_URL = "http://localhost:5000";

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [room, setRoom] = useState("");
  const [joined, setJoined] = useState(false);
  const socketRef = useRef<any>(null);

  useEffect(() => {
    if (joined && !socketRef.current) {
      socketRef.current = io(SIGNAL_SERVER_URL);
      socketRef.current.emit("join", room);
      socketRef.current.on("chat-message", (msg: string) => {
        setMessages(prev => [...prev, msg]);
      });
    }
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, [joined, room]);

  const sendMessage = () => {
    if (input.trim() && socketRef.current) {
      socketRef.current.emit("chat-message", { room, msg: input });
      setMessages(prev => [...prev, `Me: ${input}`]);
      setInput("");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-secondary/30 to-primary/5 p-4">
      <h2 className="text-2xl font-bold mb-4">Grandparent & Child Chat</h2>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Enter Room Name"
          value={room}
          onChange={e => setRoom(e.target.value)}
          className="border px-4 py-2 rounded mr-2"
        />
        {!joined ? (
          <button onClick={() => setJoined(true)} className="px-6 py-2 bg-coral text-white rounded font-bold">Join Room</button>
        ) : (
          <button onClick={() => setJoined(false)} className="px-6 py-2 bg-red-500 text-white rounded font-bold">Leave Room</button>
        )}
      </div>
      <div className="w-full max-w-md bg-white rounded shadow p-4 mb-4">
        <div className="h-64 overflow-y-auto mb-2 border rounded p-2 bg-gray-50">
          {messages.map((msg, i) => (
            <div key={i} className="mb-1">{msg}</div>
          ))}
        </div>
        <div className="flex">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            className="flex-1 border px-2 py-1 rounded mr-2"
            placeholder="Type a message..."
            disabled={!joined}
          />
          <button onClick={sendMessage} className="px-4 py-1 bg-coral text-white rounded font-bold" disabled={!joined}>Send</button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
