import React from "react";
import "./Sidebar.css";

export default function Sidebar({ topics, onTopicClick, isOpen, onClose }) {
  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <button className="close-btn" onClick={onClose} aria-label="Close sidebar">
        ✖
      </button>
      <h3>Topics</h3>
      <ul>
        {topics.map((topic, index) => (
          <li
            key={index}
            onClick={() => {
              onTopicClick(topic);
              onClose();
            }}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                onTopicClick(topic);
                onClose();
              }
            }}
          >
            {topic}
          </li>
        ))}
      </ul>
    </aside>
  );
}
