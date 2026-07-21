import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

function ChatBox() {
  const [messages, setMessages] = useState(() => {
  const savedChat = sessionStorage.getItem("currentChat");
  return savedChat ? JSON.parse(savedChat) : [];
});

const [currentChat, setCurrentChat] = useState(() => {
  const savedChat = sessionStorage.getItem("currentChat");
  return savedChat ? JSON.parse(savedChat) : [];
});
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [patientId, setPatientId] = useState(null);
  const endRef = useRef(null);

  useEffect(() => {
  sessionStorage.setItem(
    "currentChat",
    JSON.stringify(currentChat)
  );
}, [currentChat]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {

  const createPatient = async () => {

    try {

      const response = await axios.post(
        "http://localhost:5000/api/patient/reset"
      );

      setPatientId(response.data.patientId);

      console.log("Patient ID:", response.data.patientId);

    } catch (err) {

      console.error(err);

    }

  };

  createPatient();

}, []);

  const loadHistory = async () => {
  try {
    console.log("Loading history...");

    const response = await axios.get(
      "http://localhost:5000/api/history"
    );

    console.log("History:", response.data);

    setMessages(response.data);

  } catch (error) {
    console.error("Error loading history:", error);
  }
};

  const newChat = async () => {
  try {

    const response = await axios.post(
      "http://localhost:5000/api/patient/reset"
    );

    setPatientId(response.data.patientId);

    setMessages([]);
    setCurrentChat([]);
    setInput("");
sessionStorage.removeItem("currentChat");
  } catch (error) {
    console.error("Error starting new chat:", error);
  }
};

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition is not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setListening(true);

    recognition.start();

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.onerror = () => {
      setListening(false);
    };
  };
    const sendMessage = async (event) => {
    event.preventDefault();

    const text = input.trim();

    if (!text) return;

    const userEntry = {
      role: "user",
      message: text,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => {
      const updated = [...prev, userEntry];
      setCurrentChat(updated);
      return updated;
    });

    setInput("");
    setLoading(true);

    try {
      const response = await axios.post(
  "http://localhost:5000/api/chat",
  {
    patientId,
    message: text,
  }
);

      const aiEntry = {
        role: "ai",
        message: response.data.message,
        createdAt: new Date().toISOString(),
      };

      setMessages((prev) => {
        const updated = [...prev, aiEntry];
        setCurrentChat(updated);
        return updated;
      });

    } catch (error) {
      console.error("Chat Error:", error);

      const errorEntry = {
        role: "ai",
        message: "Unable to get a response. Please try again.",
        createdAt: new Date().toISOString(),
      };

      setMessages((prev) => {
        const updated = [...prev, errorEntry];
        setCurrentChat(updated);
        return updated;
      });

    } finally {
      setLoading(false);
    }
  };
  return (
  <div className="chat-box">

    {/* Sticky Buttons */}
    <div className="chat-buttons">
      <button onClick={loadHistory}>History</button>

      <button onClick={() => setMessages(currentChat)}>
        Current Chat
      </button>

      <button onClick={newChat}>
        New Chat
      </button>
    </div>

    {/* Messages */}
    <div className="messages">
      {messages.map((message, index) => (
        <div
          key={index}
          className={`message ${
            message.role === "user" ? "user" : "ai"
          }`}
        >
          {message.role === "ai" && (
            <img
              src="/images/robo.png"
              alt="AI"
              className="avatar"
            />
          )}

          <div className="bubble">
            {message.message}
          </div>

          {message.role === "user" && (
            <img
              src="/images/user.png"
              alt="User"
              className="avatar"
            />
          )}
        </div>
      ))}

      {loading && (
        <div className="message ai">
          <img
            src="/images/robo.png"
            alt="AI"
            className="avatar"
          />
          <div className="bubble">
            Typing...
          </div>
        </div>
      )}

      <div ref={endRef}></div>
    </div>

    {/* Input */}
    <div className="input-container">
      <form className="input-row" onSubmit={sendMessage}>

        <input
          type="text"
          placeholder="Ask a question or describe your symptoms..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          type="button"
          onClick={startListening}
          disabled={listening}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="white"
          >
            <path d="M12 15a3 3 0 003-3V6a3 3 0 10-6 0v6a3 3 0 003 3zm5-3a1 1 0 112 0 7.002 7.002 0 01-6 6.93V21h3a1 1 0 110 2H8a1 1 0 010-2h3v-2.07A7.002 7.002 0 015 12a1 1 0 112 0 5 5 0 0010 0z"/>
          </svg>
        </button>

        <button
          type="submit"
          disabled={loading}
        >
          ➤
        </button>

      </form>

      <p className="chat-footer">
        GenAI Assistant can make mistakes. Please verify important medical information.
      </p>
    </div>

  </div>
  );
}   
export default ChatBox;