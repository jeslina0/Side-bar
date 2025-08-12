import { useRef, useEffect } from "react";
import Markdown from "react-markdown";
import styles from "./Chat.module.css";

function Chat({ messages }) {
  return (
    <div className={styles.chat}>
      {messages.map((m, i) => (
        <div key={i} className={m.role}>
          <Markdown>{m.content}</Markdown>
        </div>
      ))}
    </div>
  );
}

export default Chat; 
