import React from 'react';
import MouseTrail from './MouseTrail';
import NeuralChatbot from './NeuralChatbot';

const Layout = ({ children }) => {
    return (
        <div style={{ minHeight: '100vh', position: 'relative', overflowX: 'hidden' }}>
            <MouseTrail />
            {children}
            <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000 }}>
                <NeuralChatbot />
            </div>
        </div>
    );
};

export default Layout;
