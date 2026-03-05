import React, { useState } from 'react';
import { Terminal, Play, CheckCircle2, AlertCircle } from 'lucide-react';

const SimulatorPage = () => {
    const [logs, setLogs] = useState([
        { type: 'system', text: '[ARCHITECT] Master node initialized by Adarsh Jain. Welcome to CLARA ULTRA.' },
        { type: 'success', text: '> System initialized. Waiting for instruction...' }
    ]);
    const [running, setRunning] = useState(false);

    const runStage = (stage) => {
        setRunning(true);
        const newLogs = [...logs, { type: 'info', text: `> Initializing Stage ${stage}: Processing Transcript...` }];
        setLogs(newLogs);

        setTimeout(() => {
            setLogs(prev => [...prev,
            { type: 'info', text: `> Extraction engine active. Analyzing intents...` },
            { type: 'success', text: `> Stage ${stage} Complete. Agent Spec v${stage} Generated.` }
            ]);
            setRunning(false);
        }, 2000);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', height: '100%' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px', alignItems: 'center' }}>
                <div className="glass-panel" style={{ padding: '30px', display: 'flex', gap: '30px', alignItems: 'center' }}>
                    <div style={{ flex: 1 }}>
                        <h2 className="text-bold" style={{ fontSize: '1.8rem', fontWeight: '900', marginBottom: '10px', color: '#000' }}>Live Pipeline Simulation</h2>
                        <p className="text-bold" style={{ color: '#444', fontSize: '1rem', fontWeight: '800' }}>Manually trigger the automation pipeline stages to observe Agent Draft generation.</p>
                    </div>
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <button
                            onClick={() => runStage(1)}
                            disabled={running}
                            className="btn-primary text-bold"
                            style={{ padding: '15px 30px', opacity: running ? 0.5 : 1, fontWeight: '900' }}
                        >
                            Stage 1: Demo Call
                        </button>
                        <button
                            onClick={() => runStage(2)}
                            disabled={running}
                            className="btn-primary text-bold"
                            style={{ padding: '15px 30px', opacity: running ? 0.5 : 1, background: 'linear-gradient(135deg, #3c096c, #1a1a2e)', fontWeight: '900' }}
                        >
                            Stage 2: Onboarding
                        </button>
                    </div>
                </div>

                <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div className="text-bold" style={{ fontSize: '0.9rem', color: 'var(--primary)' }}>SIMULATION LOAD</div>
                    <div style={{ height: '8px', background: 'rgba(0,0,0,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ width: running ? '85%' : '5%', height: '100%', background: 'var(--primary)', transition: 'width 2s' }} />
                    </div>
                    <div className="text-bold" style={{ fontSize: '0.8rem', textAlign: 'right' }}>{running ? 'PROCESSING...' : 'IDLE'}</div>
                </div>
            </div>

            <div className="glass-panel" style={{ flex: 1, padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid var(--border-glass)' }}>
                    <div style={{ display: 'flex', gap: '6px' }}>
                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }} />
                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }} />
                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }} />
                    </div>
                    <span className="text-bold" style={{ fontSize: '0.85rem', fontWeight: '900', color: '#000', marginLeft: '10px' }}>clara-orchestrator-logs</span>
                </div>

                <div style={{ flex: 1, padding: '25px', background: 'rgba(0,0,0,0.85)', fontFamily: 'monospace', fontSize: '1rem', overflowY: 'auto' }}>
                    {logs.map((log, i) => (
                        <div key={i} className="text-bold" style={{ marginBottom: '10px', color: log.type === 'success' ? '#00ff00' : log.type === 'system' ? '#9d4edd' : '#ffffff', fontWeight: '900' }}>
                            <span style={{ opacity: 0.7, marginRight: '15px', color: '#888' }}>[{new Date().toLocaleTimeString()}]</span>
                            {log.text}
                        </div>
                    ))}
                    {running && <div className="blink" style={{ color: '#9d4edd', fontWeight: '900' }}>_</div>}
                </div>
            </div>
        </div>
    );
};

export default SimulatorPage;
