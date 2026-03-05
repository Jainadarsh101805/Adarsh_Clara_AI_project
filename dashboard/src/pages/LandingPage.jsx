import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', overflow: 'hidden' }}>
            {/* Background Watermark */}
            <div className="bg-text-watermark" style={{ top: '20%', left: '50%', transform: 'translateX(-50%)' }}>
                ARCHITECT HUB
            </div>

            <header style={{ position: 'fixed', top: '20px', display: 'flex', gap: '15px', zIndex: 100 }}>
                <span className="glass-panel" style={{ padding: '8px 20px', fontSize: '0.75rem', fontWeight: 'bold', color: '#8b5cf6', textTransform: 'uppercase', border: '1px solid rgba(139, 92, 246, 0.3)' }}>Quantum v4.0</span>
                <div className="branding-box">
                    <span style={{ fontSize: '0.75rem' }}>Architect:</span>
                    <span>Adarsh Jain</span>
                </div>
            </header>

            <main className="animate-float" style={{ textAlign: 'center', maxWidth: '1000px', zIndex: 10, animationDelay: '0.2s' }}>
                <h1 className="text-gradient" style={{ fontSize: '6rem', fontWeight: '900', letterSpacing: '-4px', marginBottom: '10px', lineHeight: '1', filter: 'drop-shadow(0 0 20px rgba(157, 78, 221, 0.3))' }}>
                    CLARA <span style={{ color: '#6d28d9', textShadow: '0 0 50px rgba(109, 40, 217, 0.4)' }}>ULTRA</span>
                </h1>

                <p className="text-bold text-shadow-strong" style={{ color: '#000000', fontSize: '1.4rem', fontWeight: '800', lineHeight: '1.5', marginBottom: '50px', maxWidth: '750px', margin: '0 auto 50px' }}>
                    The Flagship Autonomous Pipeline for Enterprise Voice AI.<br />
                    Experience zero-latency, deterministic orchestration designed by **Adarsh Jain**.
                </p>

                <div style={{ display: 'flex', gap: '40px', justifyContent: 'center', marginBottom: '70px' }}>
                    {[
                        { label: 'Neural Orchestration', desc: 'Real-time transcript diffing engine' },
                        { label: 'Enterprise Flux', desc: 'Deterministic v1 to v2 updates' },
                        { label: 'Architect UI', desc: 'Glassmorphism workholic interface' },
                        { label: 'Security Mesh', desc: 'Proprietary Adarsh-Sec firewall' }
                    ].map((feature, i) => (
                        <div key={i} className="glass-panel animate-float" style={{ textAlign: 'center', padding: '30px', borderRadius: '32px', background: 'rgba(255,255,255,0.5)', border: '3px solid rgba(255,255,255,0.7)', width: '260px', boxShadow: '0 12px 40px rgba(0,0,0,0.12)' }}>
                            <div style={{ color: 'var(--primary)', fontSize: '2.5rem', marginBottom: '15px', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.15))' }}>✦</div>
                            <div className="text-bold" style={{ fontSize: '1.3rem', fontWeight: '950', marginBottom: '10px', color: '#000' }}>{feature.label}</div>
                            <div className="text-bold" style={{ fontSize: '1rem', color: '#222', lineHeight: '1.4' }}>{feature.desc}</div>
                        </div>
                    ))}
                </div>

                <div className="glass-panel animate-float" style={{ padding: '40px 60px', display: 'inline-block', position: 'relative', marginTop: '30px', animationDelay: '0.5s', border: '2px solid rgba(255,255,255,0.6)', background: 'rgba(255,255,255,0.5)' }}>
                    <div className="text-bold" style={{ position: 'absolute', top: '-18px', left: '25px', background: 'linear-gradient(90deg, #7c3aed, #db2777)', color: 'white', padding: '6px 20px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '900', boxShadow: '0 4px 15px rgba(124, 58, 237, 0.4)' }}>MASTER ACCESS</div>
                    <input
                        placeholder="Neural Token Matrix..."
                        className="text-bold"
                        style={{
                            background: 'rgba(255,255,255,0.4)',
                            border: '2px solid rgba(124, 58, 237, 0.3)',
                            padding: '22px 35px',
                            borderRadius: '18px',
                            width: '420px',
                            marginRight: '20px',
                            color: '#000',
                            fontSize: '1.3rem',
                            fontWeight: '900',
                            outline: 'none',
                            backdropFilter: 'blur(10px)',
                            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)'
                        }}
                        defaultValue="ADARSH-NEURAL-882"
                    />
                    <button onClick={() => navigate('/login')} className="btn-primary text-bold" style={{ padding: '22px 55px', fontSize: '1.3rem', borderRadius: '18px', boxShadow: '0 12px 30px rgba(124, 58, 237, 0.5)', fontWeight: '900' }}>Initiate Pipeline ➔</button>
                </div>
            </main>

            <footer style={{ position: 'fixed', bottom: '20px', color: 'var(--text-dim)', fontSize: '0.8rem' }}>
                © 2026 Developed by **Adarsh Jain** for Clara Answers Integration.
            </footer>
        </div>
    );
};

export default LandingPage;
