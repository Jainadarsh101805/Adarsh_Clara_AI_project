import React from 'react';
import Sidebar from './Sidebar';
import { User, Bell, Search } from 'lucide-react';

const DashboardLayout = ({ children }) => {
    return (
        <div style={{ display: 'flex', background: '#0a0a0b', minHeight: '100vh', color: 'white' }}>
            <Sidebar />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>

                {/* Topbar */}
                <header style={{
                    height: '80px',
                    padding: '0 40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderBottom: '1px solid var(--border-glass)',
                    background: 'rgba(10, 10, 11, 0.8)',
                    backdropFilter: 'blur(10px)',
                    zIndex: 10
                }}>
                    <div style={{ position: 'relative', width: '300px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                        <input
                            placeholder="Search pipelines..."
                            style={{
                                width: '100%',
                                padding: '10px 15px 10px 45px',
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid var(--border-glass)',
                                borderRadius: '10px',
                                color: 'white'
                            }}
                        />
                    </div>

                    <span className="text-bold" style={{ fontSize: '1.4rem', fontWeight: '900', letterSpacing: '1px', color: '#000' }}>
                        CLARA <span style={{ color: 'var(--primary)' }}>CORE</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
                        <div style={{ position: 'relative', cursor: 'pointer' }}>
                            <Bell size={20} color="var(--text-dim)" />
                            <div style={{ width: '8px', height: '8px', background: 'var(--accent)', borderRadius: '50%', position: 'absolute', top: '-2px', right: '-2px' }} />
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '10px 25px', borderRadius: '18px', background: 'rgba(255,255,255,0.3)', border: '2px solid rgba(255,255,255,0.4)', backdropFilter: 'blur(15px)' }}>
                            <div style={{ textAlign: 'right' }}>
                                <div className="branding-box text-bold" style={{ padding: '6px 15px', fontSize: '0.8rem', borderRadius: '10px' }}>
                                    ADARSH JAIN
                                </div>
                                <div className="text-bold" style={{ fontSize: '0.75rem', color: '#7c3aed', fontWeight: '900', marginTop: '5px', textAlign: 'right' }}>MASTER ARCHITECT</div>
                            </div>
                            <div style={{ width: '48px', height: '48px', background: 'linear-gradient(135deg, #7c3aed, #db2777)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 15px rgba(124, 58, 237, 0.4)' }}>
                                <User size={26} color="white" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content */}
                <main style={{ flex: 1, padding: '40px', overflowY: 'auto' }}>
                    {children}
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
