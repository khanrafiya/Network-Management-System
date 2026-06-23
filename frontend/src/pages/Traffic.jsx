import React, { useEffect, useState } from 'react';
import { getTrafficLogs } from '../services/api';
import { Search, Terminal, RefreshCw, TrendingUp } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const PROTOCOL_COLORS = {
  HTTPS: '#00d4ff',
  SSH: '#7c3aed',
  DNS: '#3fb950',
  SQL: '#d29922',
  SMTP: '#f85149',
};

const Traffic = () => {
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);

  const fetchLogs = async () => {
    const { data } = await getTrafficLogs();
    setLogs(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(fetchLogs, 3000);
    return () => clearInterval(interval);
  }, [autoRefresh]);

  const filtered = logs.filter(log =>
    log.sourceIp.includes(search) ||
    log.destinationIp.includes(search) ||
    log.protocol.toLowerCase().includes(search.toLowerCase())
  );

  // Protocol stats for bar chart
  const protocolStats = Object.entries(
    logs.reduce((acc, log) => {
      acc[log.protocol] = (acc[log.protocol] || 0) + log.byteCount;
      return acc;
    }, {})
  ).map(([protocol, bytes]) => ({ protocol, bytes }));

  const totalBytes = logs.reduce((sum, l) => sum + l.byteCount, 0);

  return (
    <div className="animate-fade" style={{ padding: '2rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700 }}>Traffic Analysis</h1>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>Packet flow and protocol distribution</p>
        </div>
        <div style={{ display: 'flex', gap: '0.7rem', alignItems: 'center' }}>
          <button
            className={`btn ${autoRefresh ? 'btn-primary' : 'btn-outline'}`}
            style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}
            onClick={() => setAutoRefresh(!autoRefresh)}
          >
            <RefreshCw size={13} /> {autoRefresh ? 'Live' : 'Paused'}
          </button>
          <button className="btn btn-outline" style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }} onClick={fetchLogs}>
            Refresh
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { label: 'Total Logs', value: logs.length, color: 'var(--accent-primary)' },
          { label: 'Total Bytes', value: `${(totalBytes / 1024).toFixed(1)} KB`, color: 'var(--success)' },
          { label: 'Protocols', value: protocolStats.length, color: 'var(--warning)' },
        ].map(s => (
          <div key={s.label} className="glass-card" style={{ padding: '1rem 1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span style={{ fontSize: '1.4rem', fontWeight: 700, color: s.color }}>{s.value}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Protocol Bar Chart */}
      <div className="glass-card" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <TrendingUp size={16} color="var(--accent-primary)" />
          <h3 style={{ fontSize: '0.9rem', fontWeight: 600 }}>Bytes by Protocol</h3>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={protocolStats} barSize={32}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
            <XAxis dataKey="protocol" stroke="var(--text-dim)" fontSize={11} tick={{ fill: 'var(--text-dim)' }} />
            <YAxis stroke="var(--text-dim)" fontSize={11} tick={{ fill: 'var(--text-dim)' }} />
            <Tooltip
              contentStyle={{ background: '#0d1117', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', fontSize: '0.8rem' }}
              itemStyle={{ color: 'var(--accent-primary)' }}
              labelStyle={{ color: 'var(--text-dim)' }}
            />
            <Bar dataKey="bytes" fill="var(--accent-primary)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: '1rem', maxWidth: '320px' }}>
        <Search size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
        <input
          type="text"
          placeholder="Search IP or protocol..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            width: '100%', padding: '0.6rem 1rem 0.6rem 2.2rem',
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: '8px', color: 'var(--text-main)', outline: 'none', fontSize: '0.85rem'
          }}
        />
      </div>

      {/* Logs Table */}
      <div className="glass-card" style={{ padding: 0, overflow: 'hidden', border: '1px solid rgba(0,212,255,0.08)' }}>
        <div style={{
          padding: '0.8rem 1.2rem',
          borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-primary)' }}>
            <Terminal size={14} />
            <span style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '1px', fontFamily: 'JetBrains Mono, monospace' }}>
              LIVE_STREAM
            </span>
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{filtered.length} entries</span>
        </div>

        <div style={{ maxHeight: '420px', overflowY: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ position: 'sticky', top: 0, background: 'var(--bg-card)', zIndex: 1 }}>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                {['Time', 'Source', 'Destination', 'Protocol', 'Bytes'].map(h => (
                  <th key={h} style={{ padding: '0.8rem 1.2rem', textAlign: 'left', fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-dim)' }}>Loading...</td></tr>
              ) : filtered.map((log, i) => (
                <tr key={i}
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.02)', transition: 'background 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.01)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ ...td, color: 'var(--text-dim)', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem' }}>
                    {new Date(log.timestamp).toLocaleTimeString()}
                  </td>
                  <td style={{ ...td, color: 'var(--accent-primary)', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.82rem' }}>{log.sourceIp}</td>
                  <td style={{ ...td, color: '#7c3aed', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.82rem' }}>{log.destinationIp}</td>
                  <td style={td}>
                    <span style={{
                      padding: '2px 8px', borderRadius: '4px', fontSize: '0.72rem', fontWeight: 600,
                      background: `${PROTOCOL_COLORS[log.protocol] || '#888'}15`,
                      color: PROTOCOL_COLORS[log.protocol] || '#888'
                    }}>
                      {log.protocol}
                    </span>
                  </td>
                  <td style={{ ...td, fontSize: '0.82rem', color: 'var(--text-dim)' }}>{log.byteCount.toLocaleString()} B</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const td = { padding: '0.8rem 1.2rem', fontSize: '0.85rem' };

export default Traffic;