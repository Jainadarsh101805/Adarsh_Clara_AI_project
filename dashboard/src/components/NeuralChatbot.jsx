import React, { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';

const NeuralChatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'assistant', text: 'Master Architect recognized. How can I optimize your Clara pipeline today?' }
    ]);
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (!input.trim()) return;
        setMessages([...messages, { role: 'user', text: input }]);
        setInput('');

        setTimeout(() => {
            setMessages(prev => [...prev, {
                role: 'assistant',
                text: 'Synchronizing with Adarsh\'s Core... Patch sequence initiated.'
            }]);
        }, 1000);
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'var(--primary)',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 20px var(--primary-glow)',
                    transition: 'transform 0.3s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
                <MessageSquare color="white" size={28} />
            </button>
        );
    }

    return (
        <div className="glass-panel" style={{
            width: '350px',
            height: '450px',
            display: 'flex',
            flexDirection: 'column',
            padding: '20px',
            animation: 'fadeIn 0.4s ease-out'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', borderBottom: '1px solid var(--border-glass)', paddingBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '8px', height: '8px', background: '#00ff00', borderRadius: '50%', boxShadow: '0 0 5px #00ff00' }} />
                    <span className="text-bold" style={{ fontWeight: '900', fontSize: '1rem', color: '#000' }}>Neural Consultant</span>
                </div>
                <button onClick={() => setIsOpen(false)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#333' }}>
                    <X size={20} />
                </button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', marginBottom: '15px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {messages.map((m, i) => (
                    <div key={i} className="text-bold" style={{
                        alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                        background: m.role === 'user' ? 'var(--primary)' : 'rgba(255,255,255,0.6)',
                        padding: '12px 16px',
                        borderRadius: '16px',
                        maxWidth: '85%',
                        fontSize: '0.9rem',
                        border: '1px solid rgba(255,255,255,0.4)',
                        color: m.role === 'user' ? 'white' : '#000',
                        fontWeight: '800',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                    }}>
                        {m.text}
                    </div>
                ))}
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Neural prompt..."
                    style={{
                        flex: 1,
                        background: 'rgba(0,0,0,0.3)',
                        border: '1px solid var(--border-glass)',
                        borderRadius: '8px',
                        padding: '10px 14px',
                        color: 'white',
                        outline: 'none',
                        fontSize: '0.85rem'
                    }}
                />
                <button onClick={handleSend} className="btn-primary" style={{ padding: '0 12px' }}>
                    <Send size={18} />
                </button>
            </div>
        </div>
    );
};

export default NeuralChatbot;
