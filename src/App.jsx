import React, { useState, useEffect } from "react";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    function handleResize() {
      const desktop = window.innerWidth >= 768;
      setIsDesktop(desktop);
      if (desktop) {
        setSidebarOpen(false); // Close sidebar when switching to desktop
      }
    }

    handleResize(); // Set initial value on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const topics = [
    "How to use AI Tools API in React App",
    "Gemini AI vs ChatGPT",
    "Comparing Models for Popular AI Tools",
    "How to use AI tools in your daily life",
    "How to use AI tools in your daily work",
  ];

  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hello! Select a topic to get started." },
  ]);

  const onTopicClick = (topic) => {
    setMessages((prev) => [
      ...prev,
      { role: "user", content: topic },
      {
        role: "assistant",
        content: `You selected the topic: "${topic}". Here's some info about it...`,
      },
    ]);
    if (!isDesktop) {
      setSidebarOpen(false);
    }
  };

  return (
    <>
     
      {!isDesktop && (
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={{
            position: "fixed",
            top: 20,
            left: 20,
            zIndex: 2000, // HIGHER than sidebar
            fontSize: 24,
            background: "#111",
            color: "#fff",
            border: "none",
            padding: "10px 15px",
            cursor: "pointer",
            borderRadius: 4,
          }}
          aria-label="Toggle sidebar"
          aria-expanded={sidebarOpen}
          className="hamburger"
        >
          ☰
        </button>
      )}

      {/* Sidebar */}
      <aside
        style={{
          position: "fixed",
          top: 0,
          left: isDesktop ? "0" : sidebarOpen ? "0" : "-250px",
          width: 250,
          height: "100vh",
          backgroundColor: "#222",
          color: "#fff",
          padding: "1rem",
          transition: "left 0.3s ease",
          zIndex: 1500, // Less than hamburger
          overflowY: "auto",
          boxShadow: !isDesktop ? "2px 0 5px rgba(0,0,0,0.5)" : "none",
        }}
      >
        {/* Close button on mobile */}
        {!isDesktop && (
          <button
            onClick={() => setSidebarOpen(false)}
            style={{
              background: "none",
              border: "none",
              color: "#fff",
              fontSize: 24,
              cursor: "pointer",
              marginBottom: "1rem",
            }}
            aria-label="Close sidebar"
          >
            ×
          </button>
        )}

        <h3>Topics</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {topics.map((topic, i) => (
            <li
              key={i}
              onClick={() => onTopicClick(topic)}
              style={{
                padding: "8px 0",
                cursor: "pointer",
                borderRadius: 4,
              }}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  onTopicClick(topic);
                }
              }}
            >
              {topic}
            </li>
          ))}
        </ul>
      </aside>

      {/* Main content */}
      <main
        style={{
          marginLeft: isDesktop ? 250 : 0,
          padding: "1rem",
          marginTop: 60,
          maxWidth: 600,
          marginRight: "auto",
          transition: "margin-left 0.3s ease",
          position: "relative",
          zIndex: 1,
          backgroundColor: "#f9f9f9",
          minHeight: "100vh",
        }}
      >
        <h1>Chat Messages</h1>
        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: 8,
            padding: 12,
            minHeight: 300,
            overflowY: "auto",
            background: "#fff",
          }}
        >
          {messages.map((m, i) => (
            <div
              key={i}
              style={{
                marginBottom: 10,
                textAlign: m.role === "assistant" ? "left" : "right",
              }}
            >
              <strong>{m.role === "assistant" ? "Assistant" : "You"}:</strong>{" "}
              <span>{m.content}</span>
            </div>
          ))}
        </div>
      </main>

      {/* CSS to hide hamburger on desktop */}
      <style>{`
        @media(min-width: 768px) {
          .hamburger {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
