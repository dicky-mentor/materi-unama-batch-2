import { useRef } from 'react';

function ChatWindow() {
  const bottomRef = useRef(null);

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ height: 200, overflowY: 'scroll', border: '1px solid gray' }}>
      {[...Array(20)].map((_, i) => (
        <p key={i}>Message {i + 1}</p>
      ))}

      <button onClick={scrollToBottom}>Scroll to Bottom</button>
      <div ref={bottomRef}></div>
    </div>
  );
}

export default ChatWindow;
