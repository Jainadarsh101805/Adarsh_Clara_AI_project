import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PlayCircle, Settings, LogOut, Cpu } from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { icon: <LayoutDashboard size={20} />, label: 'Overview', path: '/dashboard' },
        { icon: <PlayCircle size={20} />, label: 'Pipeline Simulator', path: '/dashboard/simulator' },
        { icon: <Settings size={20} />, label: 'API Clusters', path: '/dashboard/api' },
    ];

    return (
        <div className="glass-panel" style={{
            width: '260px',
            height: 'calc(100vh - 40px)',
            margin: '20px',
            padding: '30px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '40px'
        }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px', padding: '0 10px' }}>
                <div style={{
                    width: '45px',
                    height: '45px',
                    background: 'linear-gradient(135deg, #7c3aed, #db2777)',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(124, 58, 237, 0.3)'
                }}>
                    <Cpu size={24} color="white" />
                </div>
                <div className="branding-box text-bold" style={{ padding: '8px 20px', fontSize: '0.9rem', width: '100%', justifyContent: 'center', fontWeight: '950' }}>
                    CLARA ULTRA V5
                </div>
            </div>

            <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {navItems.map((item, i) => (
                    <NavLink
                        key={i}
                        to={item.path}
                        end
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 15px',
                            borderRadius: '10px',
                            color: isActive ? 'white' : 'var(--text-dim)',
                            background: isActive ? 'rgba(157, 78, 221, 0.2)' : 'transparent',
                            border: isActive ? '1px solid var(--primary)' : '1px solid transparent',
                            textDecoration: 'none',
                            transition: 'all 0.3s ease',
                            fontWeight: isActive ? '600' : '400'
                        })}
                    >
                        {item.icon}
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '20px' }}>
                <button style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 15px',
                    borderRadius: '10px',
                    color: '#ff4d4d',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left'
                }}>
                    <LogOut size={20} />
                    <span>Terminate Session</span>
                </button>
            </div>
        </div >
    );
};

export default Sidebar;
