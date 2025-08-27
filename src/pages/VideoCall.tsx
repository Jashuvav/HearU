import React, { useRef, useState } from "react";
import io from "socket.io-client";

const SIGNAL_SERVER_URL = "http://localhost:5000";

const VideoCall: React.FC = () => {
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const [callStarted, setCallStarted] = useState(false);
  const [room, setRoom] = useState("");
  const [joined, setJoined] = useState(false);
  const [isElderly, setIsElderly] = useState(false);
  const [waitingForElderly, setWaitingForElderly] = useState(false);
  const [error, setError] = useState("");
  const [socket, setSocket] = useState<any>(null);
  const [peerConnection, setPeerConnection] = useState<any>(null);

  const joinRoom = async () => {
    if (!room) {
      setError("Please enter a room name.");
      return;
    }
    setError("");
    const sock = io(SIGNAL_SERVER_URL);
    setSocket(sock);
    sock.emit("join", room);
    setJoined(true);

    sock.on("peer-joined", async () => {
      if (!isElderly) {
        setWaitingForElderly(false);
        await startCall(sock);
      }
    });

    sock.on("waiting-for-elderly", () => {
      setWaitingForElderly(true);
    });

    sock.on("signal", async ({ sender, data }) => {
      if (peerConnection) {
        await peerConnection.setRemoteDescription(new RTCSessionDescription(data));
        if (data.type === "offer") {
          const answer = await peerConnection.createAnswer();
          await peerConnection.setLocalDescription(answer);
          sock.emit("signal", { room, data: answer });
        }
      }
    });
  };

  const startCall = async (sock: any) => {
    setCallStarted(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }
      const pc = new RTCPeerConnection();
      stream.getTracks().forEach(track => pc.addTrack(track, stream));
      setPeerConnection(pc);

      pc.ontrack = (event) => {
        if (remoteVideoRef.current) {
          remoteVideoRef.current.srcObject = event.streams[0];
        }
      };

      pc.onicecandidate = (event) => {
        if (event.candidate) {
          sock.emit("signal", { room, data: event.candidate });
        }
      };

      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      sock.emit("signal", { room, data: offer });
    } catch (err) {
      setError("Could not access camera/microphone.");
      setCallStarted(false);
    }
  };

  const endCall = () => {
    setCallStarted(false);
    setJoined(false);
    setIsElderly(false);
    setWaitingForElderly(false);
    if (peerConnection) {
      peerConnection.close();
      setPeerConnection(null);
    }
    if (localVideoRef.current && localVideoRef.current.srcObject) {
      (localVideoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
      localVideoRef.current.srcObject = null;
    }
    if (remoteVideoRef.current && remoteVideoRef.current.srcObject) {
      (remoteVideoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
      remoteVideoRef.current.srcObject = null;
    }
    if (socket) {
      socket.disconnect();
      setSocket(null);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-secondary/30 to-primary/5 p-4">
      <h2 className="text-2xl font-bold mb-4">Grandparent & Child Video Call</h2>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Enter Room Name"
          value={room}
          onChange={e => setRoom(e.target.value)}
          className="border px-4 py-2 rounded mr-2"
        />
        <select
          value={isElderly ? "elderly" : "other"}
          onChange={e => setIsElderly(e.target.value === "elderly")}
          className="border px-4 py-2 rounded mr-2"
        >
          <option value="other">I am a child/adult</option>
          <option value="elderly">I am an elderly</option>
        </select>
        {!joined ? (
          <button onClick={joinRoom} className="px-6 py-2 bg-coral text-white rounded font-bold">Join Room</button>
        ) : (
          <button onClick={endCall} className="px-6 py-2 bg-red-500 text-white rounded font-bold">End Call</button>
        )}
      </div>
      {waitingForElderly && (
        <div className="mb-4 text-lg text-yellow-700 font-bold">Waiting for elderly to join the room...</div>
      )}
      <div className="flex space-x-4 mb-4">
        <video ref={localVideoRef} autoPlay playsInline className="w-64 h-48 bg-black rounded" />
        <video ref={remoteVideoRef} autoPlay playsInline className="w-64 h-48 bg-black rounded" />
      </div>
      {error && <div className="mt-4 text-red-600">{error}</div>}
    </div>
  );
};

export default VideoCall;
