import React, { useState, useEffect } from 'react';
import { Activity, Zap, Info, ChevronRight, CheckCircle, Database, Shield, Cpu, Cloud, Wifi, Lock, BarChart3, Clock } from 'lucide-react';

const ClaraCore = () => {
    const [selectedAccount, setSelectedAccount] = useState('Ben\'s Electric');
    const [latency, setLatency] = useState(12);

    useEffect(() => {
        const interval = setInterval(() => {
            setLatency(Math.floor(Math.random() * (18 - 8) + 8));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const pipelines = [
        { name: 'Ben\'s Electric', status: 'v2 (Operational)', version: 'V2', type: 'HVAC' },
        { name: 'Shelley\'s Plumbing', status: 'v2 (Operational)', version: 'V2', type: 'Plumbing' },
        { name: 'Quick HVAC', status: 'v2 (Operational)', version: 'V2', type: 'HVAC' },
        { name: 'Safe Guard Alarms', status: 'v2 (Operational)', version: 'V2', type: 'Alarms' },
        { name: 'Elite Facility', status: 'v2 (Operational)', version: 'V2', type: 'Maintenance' },
        { name: 'Alpha Fire Pro', status: 'v1 (Deploying)', version: 'V1', type: 'Fire Safety' },
    ];

    return (
        <div style={{ position: 'relative', minHeight: '100%', paddingBottom: '50px' }}>
            {/* Background Watermark */}
            <div className="bg-text-watermark" style={{ top: '10%', left: '50%', transform: 'translateX(-50%)' }}>
                CLARA V5
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '30px', height: '100%' }}>
                {/* Sidebar List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                    <div className="glass-panel" style={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                            <Database size={20} color="var(--primary)" />
                            <h3 className="text-bold" style={{ fontSize: '1.2rem', fontWeight: '900', color: '#000' }}>Active Pipelines</h3>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {pipelines.map((p, i) => (
                                <div
                                    key={i}
                                    onClick={() => setSelectedAccount(p.name)}
                                    className="glass-card"
                                    style={{
                                        padding: '15px 20px',
                                        cursor: 'pointer',
                                        border: selectedAccount === p.name ? '3px solid var(--primary)' : '1.5px solid rgba(255,255,255,0.4)',
                                        background: selectedAccount === p.name ? 'rgba(157, 78, 221, 0.2)' : 'rgba(255,255,255,0.3)',
                                        boxShadow: selectedAccount === p.name ? '0 8px 20px rgba(157, 78, 221, 0.3)' : 'none'
                                    }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                                        <span className="text-bold" style={{ fontWeight: '900', fontSize: '1.1rem', color: '#000' }}>{p.name}</span>
                                        <span className="text-bold" style={{ background: 'var(--primary)', color: 'white', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '900' }}>{p.version}</span>
                                    </div>
                                    <div className="text-bold" style={{ fontSize: '0.9rem', color: '#333' }}>{p.status}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* System Health Matrix */}
                    <div className="glass-panel" style={{ padding: '20px' }}>
                        <div className="text-bold" style={{ fontSize: '1rem', color: '#000', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Cpu size={18} color="var(--accent)" /> System Health
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {[
                                { label: 'Neural Latency', val: `${latency}ms`, color: '#22c55e' },
                                { label: 'Throughput', val: '4.2k req/s', color: '#7c3aed' },
                                { label: 'Mem Load', val: '24%', color: '#db2777' }
                            ].map((stat, i) => (
                                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span className="text-bold" style={{ fontSize: '0.85rem', color: '#444' }}>{stat.label}</span>
                                    <span className="text-bold" style={{ fontSize: '0.85rem', color: stat.color }}>{stat.val}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                    {/* Top Stats Banner */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
                        {[
                            { icon: <Clock />, label: 'Uptime', val: '99.98%', sub: 'Architect Tier' },
                            { icon: <Wifi />, label: 'Connectivity', val: 'Stable', sub: 'Retell 4.0' },
                            { icon: <Shield />, label: 'Firewall', val: 'Active', sub: 'Adarsh-Sec' },
                            { icon: <Zap />, label: 'Neural Power', val: 'Flux-MAX', sub: 'Proprietary' }
                        ].map((s, i) => (
                            <div key={i} className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '15px', border: '2px solid rgba(255,255,255,0.7)' }}>
                                <div style={{ background: 'var(--primary)', padding: '10px', borderRadius: '12px', color: 'white' }}>{s.icon}</div>
                                <div>
                                    <div className="text-bold" style={{ fontSize: '0.75rem', color: '#555', textTransform: 'uppercase' }}>{s.label}</div>
                                    <div className="text-bold" style={{ fontSize: '1.2rem', color: '#000' }}>{s.val}</div>
                                    <div style={{ fontSize: '0.65rem', color: 'var(--primary)', fontWeight: '800' }}>{s.sub}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
                        {/* Main Interaction Area */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                            {/* Config Delta Section */}
                            <div className="glass-panel" style={{ padding: '30px', position: 'relative', minHeight: '300px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '25px' }}>
                                    <BarChart3 size={24} color="var(--primary)" />
                                    <h3 className="text-bold" style={{ fontSize: '1.4rem', fontWeight: '900', color: '#000' }}>Operational Insights: {selectedAccount}</h3>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                    <div className="glass-card" style={{ padding: '20px', background: 'rgba(255,255,255,0.4)', borderRadius: '20px' }}>
                                        <div className="text-bold" style={{ fontSize: '0.9rem', marginBottom: '10px' }}>Neural Latency Distribution</div>
                                        <div style={{ height: '60px', width: '100%', position: 'relative', overflow: 'hidden' }}>
                                            <svg width="100%" height="60">
                                                <path d="M0 40 Q 50 10 100 40 T 200 30 T 300 50 T 400 20" fill="none" stroke="var(--primary)" strokeWidth="4" />
                                                <path d="M0 40 Q 50 10 100 40 T 200 30 T 300 50 T 400 20" fill="none" stroke="var(--primary)" strokeWidth="2" opacity="0.3" transform="translate(0, 5)" />
                                            </svg>
                                        </div>
                                    </div>
                                    <div className="glass-card" style={{ padding: '20px', background: 'rgba(255,255,255,0.4)', borderRadius: '20px' }}>
                                        <div className="text-bold" style={{ fontSize: '0.9rem', marginBottom: '10px' }}>Security Layer Audit</div>
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px' }}>
                                            {Array(10).fill(0).map((_, i) => (
                                                <div key={i} style={{ width: '12px', height: '12px', borderRadius: '50%', background: i < 8 ? '#22c55e' : '#eab308' }} />
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div style={{ color: '#444', fontSize: '1rem', textAlign: 'center', padding: '40px 0' }}>
                                    <Info size={40} style={{ marginBottom: '15px', color: 'var(--primary)' }} />
                                    <p className="text-bold">Neural core is synchronized with localized enterprise protocols. No version drift detected.</p>
                                </div>
                            </div>

                            {/* Neural Call Flow Section */}
                            <div className="glass-panel" style={{ padding: '30px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '25px' }}>
                                    <Activity size={24} color="var(--accent)" />
                                    <h3 className="text-bold" style={{ fontSize: '1.4rem', fontWeight: '900', color: '#000' }}>Neural Communication Stream</h3>
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '25px', background: 'rgba(255,255,255,0.3)', borderRadius: '20px', border: '3px solid rgba(255,255,255,0.6)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                        <div style={{ background: 'linear-gradient(135deg, #7c3aed, #db2777)', padding: '12px', borderRadius: '15px', color: 'white', boxShadow: '0 8px 15px rgba(124, 58, 237, 0.4)' }}>
                                            <CheckCircle size={28} />
                                        </div>
                                        <div>
                                            <div className="text-bold" style={{ fontSize: '1.2rem', fontWeight: '950', color: '#000' }}>Stage 4: Core Deployment</div>
                                            <div className="text-bold" style={{ fontSize: '0.95rem', color: '#444' }}>Pipeline "{selectedAccount}" is fully operational at edge cluster 2.</div>
                                        </div>
                                    </div>
                                    <button className="btn-primary text-bold" style={{ padding: '12px 30px', fontSize: '1rem', borderRadius: '12px' }}>V5 SPECS <ChevronRight size={18} /></button>
                                </div>
                            </div>
                        </div>

                        {/* Right Column Panels */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                            <div className="glass-panel" style={{ padding: '25px', background: 'rgba(0,0,0,0.8)', border: 'none', color: 'white' }}>
                                <div className="text-bold" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', color: 'var(--primary)' }}>
                                    <Lock size={18} /> SECURITY GRID
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
                                    {Array(16).fill(0).map((_, i) => (
                                        <div key={i} style={{ height: '30px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', color: i % 5 === 0 ? '#ff00ff' : '#22c55e' }}>
                                            {i % 5 === 0 ? 'ERR' : 'OK'}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="glass-panel" style={{ padding: '25px', border: '2px dashed var(--primary)' }}>
                                <div className="text-bold" style={{ color: '#000', fontSize: '1.1rem', marginBottom: '10px' }}>Architect Briefing</div>
                                <p className="text-bold" style={{ fontSize: '0.85rem', color: '#333', lineHeight: '1.4' }}>
                                    The V5 Ultra-Premium expansion is now live. All localized protocols for HVAC and Plumbing sectors are deterministic.
                                </p>
                                <div className="branding-box text-bold" style={{ marginTop: '20px', width: '100%', justifyContent: 'center', fontSize: '0.7rem' }}>
                                    MASTER ARCHITECT ADARSH JAIN
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClaraCore;
