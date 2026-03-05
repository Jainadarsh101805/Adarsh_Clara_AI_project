import React from 'react';
import { Key, Globe, Cloud, Shield, CheckCircle } from 'lucide-react';

const ApiClusters = () => {
    const clusters = [
        { name: 'Retell Orchestrator', status: 'Connected', type: 'Voice Engine', lastSynced: '2 mins ago', load: '12%' },
        { name: 'n8n Workflow Hub', status: 'Active', type: 'Automation', lastSynced: '15 mins ago', load: '45%' },
        { name: 'Whisper Cluster', status: 'Connected', type: 'Transcription', lastSynced: '1 hour ago', load: '8%' },
        { name: 'Neural Patch Layer', status: 'Standby', type: 'Optimization', lastSynced: 'N/A', load: '0%' },
        { name: 'Adarsh Security Layer', status: 'Shielded', type: 'Firewall', lastSynced: 'Live', load: '100% Protection' },
        { name: 'Edge Node Gamma', status: 'Connected', type: 'Cluster', lastSynced: '5 mins ago', load: '14%' },
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', height: '100%' }}>
            <div className="glass-panel" style={{ padding: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '3px solid rgba(255,255,255,0.7)' }}>
                <div>
                    <h2 className="text-bold" style={{ fontSize: '2rem', fontWeight: '950', marginBottom: '10px', color: '#000' }}>Global API Cluster Management</h2>
                    <p className="text-bold" style={{ color: '#444', fontSize: '1.1rem', fontWeight: '800' }}>Securely manage keys and synchronization for all integrated AI services. Managed by Master Architect.</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div className="text-bold" style={{ fontSize: '0.8rem', color: 'var(--primary)', marginBottom: '5px' }}>GLOBAL SYNC STATUS</div>
                    <div className="text-bold" style={{ fontSize: '1.8rem', color: '#22c55e' }}>DE-LOCALIZED OK</div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                {clusters.map((c, i) => (
                    <div key={i} className="glass-panel" style={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ background: i === 3 ? 'rgba(255,255,255,0.05)' : 'rgba(34, 197, 94, 0.1)', padding: '8px', borderRadius: '10px' }}>
                                <Cloud size={20} color={i === 3 ? 'var(--text-dim)' : '#22c55e'} />
                            </div>
                            <span style={{ fontSize: '0.65rem', fontWeight: '800', background: 'rgba(255,255,255,0.05)', padding: '4px 10px', borderRadius: '20px', border: '1px solid var(--border-glass)' }}>{c.type}</span>
                        </div>

                        <div>
                            <h3 className="text-bold" style={{ fontSize: '1.2rem', fontWeight: '900', marginBottom: '6px', color: '#000' }}>{c.name}</h3>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div style={{ width: '8px', height: '8px', background: i === 3 ? '#999' : '#00aa00', borderRadius: '50%', boxShadow: '0 0 5px rgba(0,255,0,0.3)' }} />
                                <span className="text-bold" style={{ fontSize: '0.9rem', color: '#333', fontWeight: '800' }}>{c.status} • Sync: {c.lastSynced}</span>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                            <button className="btn-primary" style={{ flex: 1, padding: '10px', fontSize: '0.75rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-glass)', color: 'white' }}>Rotate Key</button>
                            <button className="btn-primary" style={{ flex: 1, padding: '10px', fontSize: '0.75rem' }}>Configure</button>
                        </div>
                    </div>
                ))}

                <div className="glass-panel" style={{ padding: '25px', border: '2px dashed var(--border-glass)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'pointer', opacity: 0.7 }}>
                    <div style={{ width: '40px', height: '40px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontSize: '1.5rem', fontWeight: '300' }}>+</span>
                    </div>
                    <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>Add Cluster</span>
                </div>
            </div>
        </div>
    );
};

export default ApiClusters;
