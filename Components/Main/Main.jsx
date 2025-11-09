import { useState, useRef, useEffect } from "react";
import axios from "axios";
import "./Main.css";
import upArrow from "../../assets/upparrow.svg";

function Main() {
  const [messages, setMessages] = useState([]); // store chat history
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    try {
      const res = await axios.post("http://localhost:5000/api/chat", {
        message: input,
      });

      const botMessage = { sender: "bot", text: res.data.reply };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⚠️ Server not responding. Try again later." },
      ]);
    }
  };

  return (
    <>
      {/* Navbar */}
      <nav>
        <ul>
          <li className="logo">
            <img
              src="https://i.postimg.cc/WzkCM20g/logo1.png"
              alt="CampusCare Logo"
            />
          </li>
          <li>
            <a href="/">
              <i className="fa fa-home"></i> Home
            </a>
          </li>
          <li>
            <a
              href="https://www.utp.edu.my/Pages/PCS.aspx"
              target="_blank"
              rel="noreferrer"
            >
              <i className="fa fa-university"></i> Visit UTP PCS
            </a>
          </li>
          <li>
            <a href="#">
              <i className="fa fa-heartbeat"></i> Mental Health
            </a>
          </li>
        </ul>
      </nav>

      {/* Background animation */}
      <div className="bubbles">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="bubble"></div>
        ))}
      </div>

      {/* Chat Section */}
      <div className="chat-section">
        <div className="chat-box">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`message ${msg.sender === "user" ? "user-msg" : "bot-msg"}`}
            >
              {msg.text}
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <form className="enter-input-section" onSubmit={handleSend}>
          <div className="input-box">
            <input
              type="text"
              placeholder="Ask me anything about Mental Health"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button className="submit" type="submit">
              <img src={upArrow} alt="Up Arrow" className="icon" />
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default Main;
