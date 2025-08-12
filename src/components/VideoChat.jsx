import React, { useEffect, useRef, useState } from "react";
import io from "socket.io-client";
import Peer from "simple-peer";
import { useParams } from "react-router-dom";

const SERVER_URL = "http://localhost:5000"; // তোমার সার্ভারের URL

const VideoChat = () => {
  const { roomId } = useParams(); // URL থেকে রুম আইডি নেবে, যেমন /video/:roomId
  const [peers, setPeers] = useState([]);
  const socketRef = useRef();
  const userVideo = useRef();
  const peersRef = useRef([]);

  useEffect(() => {
    socketRef.current = io(SERVER_URL);

    navigator.mediaDevices
      .getUserMedia({ video: true, audio: true })
      .then((stream) => {
        userVideo.current.srcObject = stream;

        socketRef.current.emit("join-room", roomId, socketRef.current.id);

        socketRef.current.on("user-connected", (userId) => {
          const peer = createPeer(userId, socketRef.current.id, stream);
          peersRef.current.push({
            peerID: userId,
            peer,
          });
          setPeers((users) => [...users, peer]);
        });

        socketRef.current.on("signal", (data) => {
          const item = peersRef.current.find(
            (p) => p.peerID === data.from
          );
          if (item) {
            item.peer.signal(data.signal);
          }
        });

        socketRef.current.on("user-disconnected", (userId) => {
          const peerObj = peersRef.current.find((p) => p.peerID === userId);
          if (peerObj) {
            peerObj.peer.destroy();
          }
          peersRef.current = peersRef.current.filter((p) => p.peerID !== userId);
          setPeers((users) => users.filter((p) => p !== peerObj.peer));
        });
      });

    return () => {
      socketRef.current.disconnect();
      peersRef.current.forEach((p) => p.peer.destroy());
    };
  }, [roomId]);

  function createPeer(userToSignal, callerID, stream) {
    const peer = new Peer({
      initiator: true,
      trickle: false,
      stream,
    });

    peer.on("signal", (signal) => {
      socketRef.current.emit("signal", {
        to: userToSignal,
        from: callerID,
        signal,
      });
    });

    return peer;
  }

  function addPeer(incomingSignal, callerID, stream) {
    const peer = new Peer({
      initiator: false,
      trickle: false,
      stream,
    });

    peer.on("signal", (signal) => {
      socketRef.current.emit("signal", {
        to: callerID,
        from: socketRef.current.id,
        signal,
      });
    });

    peer.signal(incomingSignal);

    return peer;
  }

  return (
    <div>
      <h2 className="text-center font-bold text-2xl mb-4">Video Chat Room: {roomId}</h2>
      <div className="flex flex-wrap gap-4 justify-center">
        <video
          muted
          ref={userVideo}
          autoPlay
          playsInline
          className="w-64 h-48 bg-black rounded"
        />
        {peers.map((peer, index) => (
          <Video key={index} peer={peer} />
        ))}
      </div>
    </div>
  );
};

const Video = ({ peer }) => {
  const ref = useRef();

  useEffect(() => {
    peer.on("stream", (stream) => {
      if (ref.current) {
        ref.current.srcObject = stream;
      }
    });
  }, [peer]);

  return (
    <video
      ref={ref}
      autoPlay
      playsInline
      className="w-64 h-48 bg-black rounded"
    />
  );
};

export default VideoChat;
