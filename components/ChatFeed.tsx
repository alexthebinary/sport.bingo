import React, { useEffect, useRef, useState } from 'react';
import { ChatMessage } from '../types';

interface ChatFeedProps {
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
}

const ChatFeed: React.FC<ChatFeedProps> = ({ messages, onSendMessage }) => {
  const feedEndRef = useRef<HTMLDivElement>(null);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      onSendMessage(newMessage.trim());
      setNewMessage('');
    }
  };

  return (
    <div className="w-full h-full min-h-[300px] md:min-h-0 p-4 bg-black/30 border border-pink-500/50 rounded-xl shadow-2xl flex flex-col">
      <div className="flex justify-center items-center gap-4 mb-3">
        <h2 className="text-2xl text-center text-white font-title">Match Chat</h2>
      </div>

      <div className="flex-grow h-80 md:h-auto overflow-y-auto bg-slate-900/50 p-3 border border-slate-700 rounded-lg mb-4">
        {messages.length === 0 && (
            <p className="text-slate-400">
              Starting live game simulation... Chat is now open.
            </p>
        )}
        <ul className="space-y-3">
          {[...messages].reverse().map((msg, index) => (
            <li key={index} className="text-base animate-fade-in break-words">
              {msg.type === 'SIMULATION' ? (
                 <p className="text-slate-400">
                    <span className="text-slate-500 mr-3">{msg.timestamp}</span>
                    {msg.text}
                 </p>
              ) : (
                 <p>
                    <span className="text-pink-400 font-bold">{msg.username}:</span>
                    <span className="text-slate-200 ml-2">{msg.text}</span>
                 </p>
              )}
            </li>
          ))}
        </ul>
        <div ref={feedEndRef} />
      </div>
      
      <form onSubmit={handleSubmit} className="flex gap-3">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type your message..."
          className="flex-grow px-3 py-2 text-white bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
          autoComplete="off"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-pink-600 text-white font-bold rounded-lg hover:bg-pink-700 transition-colors"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default ChatFeed;