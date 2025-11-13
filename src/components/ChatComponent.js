import React, { useState } from "react";
import ReactMarkdown from "react-markdown";

// API base: hardcoded to deployed URL
const API_BASE = 'https://nutrieatcoach-backend-deployment-latest.onrender.com';

function ChatComponent() {
    const [prompt, setPrompt] = useState('');
    const [chatResponse, setChatResponse] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const askAI = async (e) => {
        e?.preventDefault();
        if (!prompt.trim()) return;
        setLoading(true);
        setError('');
        try {
            const response = await fetch(`${API_BASE}/ask-ai?prompt=${encodeURIComponent(prompt)}`);
            if (!response.ok) throw new Error(`AI request failed: ${response.status}`);
            const data = await response.text();
            setChatResponse(data);
        } catch (err) {
            console.error("Error: ", err);
            setError(err.message || 'Failed to get a response.');
        } finally {
            setLoading(false);
        }
    };

    return(
        <div className="tab-content">
            <h2 className="heading">AI Fitness Assistant</h2>
            <form onSubmit={askAI} className="inline-form">
                <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Ask your AI Coach..."
                />
                <button type="submit" disabled={loading}>{loading ? 'Thinking…' : 'Ask AI'}</button>
            </form>
            {error && <p className="error">{error}</p>}
            <div className="output">
                <ReactMarkdown>{chatResponse}</ReactMarkdown>
            </div>
        </div>
    );
}

export default ChatComponent;