import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I am MemoryOS. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      // Send the message straight to your FastAPI backend server
      const response = await axios.post('http://localhost:8000/api/chat', {
        message: userMessage.content
      });

      const aiMessage = { role: 'assistant', content: response.data.response };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Error communicating with backend:", error);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: '❌ System Error: Could not reach the backend brain.' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '20px', fontFamily: 'sans-serif', backgroundColor: '#1a1a1a', color: '#fff', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.3)' }}>
      <h2 style={{ textAlign: 'center', borderBottom: '1px solid #333', paddingBottom: '10px' }}>🧠 MemoryOS Core</h2>
      
      <div style={{ height: '400px', overflowY: 'auto', padding: '10px', backgroundColor: '#111', borderRadius: '8px', marginBottom: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {messages.map((msg, index) => (
          <div key={index} style={{ alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start', backgroundColor: msg.role === 'user' ? '#007acc' : '#333', padding: '10px 14px', borderRadius: '12px', maxWidth: '80%' }}>
            <strong>{msg.role === 'user' ? 'You' : 'AI'}:</strong> {msg.content}
          </div>
        ))}
        {loading && <div style={{ fontStyle: 'italic', color: '#888' }}>MemoryOS is thinking...</div>}
      </div>

      <form onSubmit={sendMessage} style={{ display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="Type something to remember..." 
          style={{ flex: 1, padding: '12px', borderRadius: '6px', border: 'none', backgroundColor: '#2a2a2a', color: '#fff', fontSize: '16px' }}
        />
        <button type="submit" style={{ padding: '12px 20px', borderRadius: '6px', border: 'none', backgroundColor: '#007acc', color: '#fff', cursor: 'pointer', fontWeight: 'bold' }}>Send</button>
      </form>
    </div>
  );
}

export default App;