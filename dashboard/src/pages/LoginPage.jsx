import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';

const LoginPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleAuth = (e) => {
        e.preventDefault();
        navigate('/dashboard');
    };

    return (
        <div className="login-container" style={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'radial-gradient(circle at center, #1a1a2e 0%, #0a0a0b 100%)'
        }}>
            <div style={{ position: 'relative', width: '100%', minHeight: '100vh', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                {/* Background Watermark */}
                <div className="bg-text-watermark" style={{ top: '30%', left: '50%', transform: 'translateX(-50%)' }}>
                    ACCESS V5
                </div>

                <div className="glass-panel" style={{
                    width: '450px',
                    padding: '40px 50px',
                    textAlign: 'center',
                    animation: 'fadeIn 0.6s ease-out',
                    background: 'rgba(255, 255, 255, 0.65)',
                    border: '3px solid rgba(255, 255, 255, 0.8)',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.15)'
                }}>
                    <div style={{ marginBottom: '25px' }}>
                        <div className="animate-float" style={{
                            width: '60px',
                            height: '60px',
                            background: 'linear-gradient(135deg, #7c3aed, #db2777)',
                            borderRadius: '16px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto 15px',
                            boxShadow: '0 8px 20px rgba(124, 58, 237, 0.4)'
                        }}>
                            <ShieldCheck size={32} color="white" />
                        </div>
                        <h2 className="text-gradient text-bold" style={{ fontSize: '1.8rem', fontWeight: '900', letterSpacing: '-1px' }}>
                            {isLogin ? 'Neural Interface' : 'Architect Registry'}
                        </h2>
                        <div className="branding-box text-bold" style={{ marginTop: '12px', fontSize: '0.75rem', boxShadow: '0 4px 15px rgba(157, 78, 221, 0.4)' }}>
                            SECURED BY Master Architect
                        </div>
                    </div>

                    <div style={{ display: 'flex', background: 'rgba(255,255,255,0.3)', borderRadius: '12px', padding: '6px', marginBottom: '30px', border: '1px solid rgba(124, 58, 237, 0.2)' }}>
                        <button onClick={() => setIsLogin(true)} className="text-bold" style={{ flex: 1, padding: '10px', border: 'none', borderRadius: '8px', background: isLogin ? 'var(--primary)' : 'transparent', color: isLogin ? 'white' : '#333', cursor: 'pointer', fontWeight: '900', transition: '0.3s' }}>Login</button>
                        <button onClick={() => setIsLogin(false)} className="text-bold" style={{ flex: 1, padding: '10px', border: 'none', borderRadius: '8px', background: !isLogin ? 'var(--primary)' : 'transparent', color: !isLogin ? 'white' : '#333', cursor: 'pointer', fontWeight: '900', transition: '0.3s' }}>Sign Up</button>
                    </div>

                    <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div style={{ position: 'relative' }}>
                            <User size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-dim)' }} />
                            <input
                                type="text"
                                placeholder="Username or Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '12px 12px 12px 40px',
                                    background: 'rgba(255,255,255,0.05)',
                                    border: '1px solid var(--border-glass)',
                                    borderRadius: '8px',
                                    color: 'white',
                                    outline: 'none'
                                }}
                            />
                        </div>

                        <div style={{ position: 'relative' }}>
                            <Lock size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-dim)' }} />
                            <input
                                type="password"
                                placeholder="Security Key"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '12px 12px 12px 40px',
                                    background: 'rgba(255,255,255,0.05)',
                                    border: '1px solid var(--border-glass)',
                                    borderRadius: '8px',
                                    color: 'white',
                                    outline: 'none'
                                }}
                            />
                        </div>

                        <button type="submit" className="btn-primary" style={{ marginTop: '5px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                            {isLogin ? 'Initialize Session' : 'Create Cluster ID'} <ArrowRight size={18} />
                        </button>
                    </form>

                    <p style={{ marginTop: '25px', color: 'var(--text-dim)', fontSize: '0.75rem' }}>
                        Managed by **Adarsh Jain** Integration protocols.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
