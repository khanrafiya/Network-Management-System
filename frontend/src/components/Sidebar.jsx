import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Cpu, Activity, Bell, FileText, LogOut, Shield } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
  const { logout, user } = useContext(AuthContext);

  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={18} />, path: '/' },
    { name: 'Devices', icon: <Cpu size={18} />, path: '/devices' },
    { name: 'Traffic', icon: <Activity size={18} />, path: '/traffic' },
    { name: 'Alerts', icon: <Bell size={18} />, path: '/alerts' },
    { name: 'Reports', icon: <FileText size={18} />, path: '/reports' },
  ];

  return (
    <div style={{
      width: 'var(--sidebar-width)',
      height: '100vh',
      backgroundColor: 'var(--bg-card)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed',
      left: 0, top: 0,
      zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
        <div style={{ padding: '0.5rem', borderRadius: '10px', background: 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(124,58,237,0.2))', border: '1px solid rgba(0,212,255,0.2)' }}>
          <Shield size={20} color="var(--accent-primary)" />
        </div>
        <div>
          <h2 style={{ fontSize: '1rem', fontWeight: 800, color: '#fff' }}>NMS CORE</h2>
          <p style={{ fontSize: '0.65rem', color: 'var(--text-dim)', letterSpacing: '1px' }}>NETWORK MONITOR</p>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '1rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '1px', padding: '0.5rem 0.8rem', marginBottom: '0.25rem' }}>NAVIGATION</p>
        {menuItems.map((item) => (
          <NavLink key={item.name} to={item.path} end={item.path === '/'}
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: '0.8rem',
              padding: '0.7rem 0.9rem', borderRadius: '8px',
              backgroundColor: isActive ? 'rgba(0,212,255,0.08)' : 'transparent',
              color: isActive ? 'var(--accent-primary)' : 'var(--text-dim)',
              border: isActive ? '1px solid rgba(0,212,255,0.15)' : '1px solid transparent',
              fontSize: '0.875rem', fontWeight: isActive ? 600 : 400,
              transition: 'all 0.15s ease',
            })}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* User + Logout */}
      <div style={{ padding: '1rem 0.75rem', borderTop: '1px solid var(--border)' }}>
        <div style={{ padding: '0.75rem', borderRadius: '8px', backgroundColor: 'var(--bg-hover)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700, color: '#fff' }}>
            {user?.username?.[0]?.toUpperCase() || 'A'}
          </div>
          <div>
            <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user?.username || 'admin'}</p>
            <p style={{ fontSize: '0.7rem', color: 'var(--success)' }}>● Active Session</p>
          </div>
        </div>
        <button onClick={logout} style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: '0.8rem',
          padding: '0.7rem 0.9rem', borderRadius: '8px', border: 'none',
          backgroundColor: 'transparent', color: 'var(--text-dim)',
          cursor: 'pointer', fontSize: '0.875rem', fontFamily: 'Inter, sans-serif',
          transition: 'all 0.15s',
        }}
          onMouseEnter={e => { e.currentTarget.style.color = 'var(--danger)'; e.currentTarget.style.backgroundColor = 'rgba(248,81,73,0.05)'; }}
          onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-dim)'; e.currentTarget.style.backgroundColor = 'transparent'; }}
        >
          <LogOut size={18} /> Log Out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;