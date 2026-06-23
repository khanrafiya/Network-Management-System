import React, { useEffect, useState } from 'react';
import { getDevices, getTrafficLogs, getAlerts } from '../services/api';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { Activity, ShieldAlert, Cpu, Network, TrendingUp, Clock, RefreshCw } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({ totalDevices: 0, onlineDevices: 0, offlineDevices: 0, alertCount: 0 });
  const [trafficData, setTrafficData] = useState([]);
  const [recentAlerts, setRecentAlerts] = useState([]);
  const [protocolData, setProtocolData] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    const [devRes, alertRes, trafficRes] = await Promise.all([getDevices(), getAlerts(), getTrafficLogs()]);
    const devices = devRes.data;

    setStats({
      totalDevices: devices.length,
      onlineDevices: devices.filter(d => d.status === 'online').length,
      offlineDevices: devices.filter(d => d.status === 'offline').length,
      alertCount: alertRes.data.filter(a => a.status === 'active').length
    });

    setRecentAlerts(alertRes.data.slice(0, 4));

    const chartData = trafficRes.data.slice(-30).map(log => ({
      time: new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      bytes: log.byteCount
    }));
    setTrafficData(chartData);

    const protocolCount = {};
    trafficRes.data.forEach(log => {
      protocolCount[log.protocol] = (protocolCount[log.protocol] || 0) + 1;
    });
    setProtocolData(Object.entries(protocolCount).map(([name, value]) => ({ name, value })));
    setLastUpdated(new Date());
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const COLORS = ['#00d4ff', '#7c3aed', '#3fb950', '#d29922', '#f85149'];

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ width: 40, height: 40, border: '3px solid var(--border)', borderTop: '3px solid var(--accent-primary)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>Loading dashboard...</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  return (
    <div className="animate-fade" style={{ padding: '2rem', maxWidth: '1400px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700, letterSpacing: '-0.3px' }}>Network Overview</h1>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem', marginTop: '0.2rem' }}>Real-time monitoring and analytics</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-dim)', fontSize: '0.8rem' }}>
            <Clock size={14} />
            Updated {lastUpdated.toLocaleTimeString()}
          </div>
          <button className="btn btn-outline" onClick={fetchData} style={{ padding: '0.45rem 0.9rem' }}>
            <RefreshCw size={14} /> Refresh
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
        <StatCard title="Total Devices" value={stats.totalDevices} icon={<Cpu size={18} />} color="var(--accent-primary)" sub={`${stats.onlineDevices} online`} />
        <StatCard title="Online" value={stats.onlineDevices} icon={<Network size={18} />} color="var(--success)" sub="Stable" />
        <StatCard title="Offline" value={stats.offlineDevices} icon={<TrendingUp size={18} />} color="var(--warning)" sub="Needs attention" />
        <StatCard title="Active Alerts" value={stats.alertCount} icon={<ShieldAlert size={18} />} color="var(--danger)" sub={stats.alertCount > 0 ? "Requires action" : "All clear"} />
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        {/* Traffic Chart */}
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600 }}>Traffic Analytics</h3>
              <p style={{ color: 'var(--text-dim)', fontSize: '0.78rem', marginTop: '0.2rem' }}>Bytes/sec over time</p>
            </div>
            <span className="badge badge-info pulse">● LIVE</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={trafficData}>
              <defs>
                <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
              <XAxis dataKey="time" stroke="var(--text-muted)" fontSize={11} tick={{ fill: 'var(--text-dim)' }} />
              <YAxis stroke="var(--text-muted)" fontSize={11} tick={{ fill: 'var(--text-dim)' }} />
              <Tooltip contentStyle={{ background: '#0d1117', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', fontSize: '0.8rem' }} itemStyle={{ color: '#00d4ff' }} labelStyle={{ color: 'var(--text-dim)' }} />
              <Area type="monotone" dataKey="bytes" stroke="#00d4ff" strokeWidth={2} fill="url(#grad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Protocol Pie */}
        <div className="glass-card">
          <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.3rem' }}>Protocol Mix</h3>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.78rem', marginBottom: '1rem' }}>Distribution by type</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={protocolData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                {protocolData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#0d1117', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', fontSize: '0.8rem' }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
            {protocolData.map((p, i) => (
              <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS[i % COLORS.length] }} />
                {p.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="glass-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: 600 }}>Recent Alerts</h3>
          <a href="/alerts" style={{ fontSize: '0.78rem', color: 'var(--accent-primary)' }}>View all →</a>
        </div>
        {recentAlerts.length === 0 ? (
          <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem', textAlign: 'center', padding: '2rem' }}>✓ No active alerts</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {recentAlerts.map(alert => (
              <div key={alert._id} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '0.8rem 1rem', borderRadius: '8px', background: 'var(--bg-hover)',
                borderLeft: `3px solid ${alert.severity === 'high' ? 'var(--danger)' : 'var(--warning)'}`
              }}>
                <div>
                  <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{alert.type}</p>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginTop: '0.1rem' }}>{alert.message}</p>
                </div>
                <span className={`badge ${alert.severity === 'high' ? 'badge-danger' : 'badge-warning'}`}>
                  {alert.severity.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, color, sub }) => (
  <div className="glass-card" style={{ padding: '1.2rem' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', fontWeight: 500 }}>{title}</p>
      <div style={{ padding: '0.45rem', borderRadius: '8px', background: `${color}15`, color }}>{icon}</div>
    </div>
    <h2 style={{ fontSize: '2rem', fontWeight: 700, letterSpacing: '-1px', color }}>{value}</h2>
    <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.3rem' }}>{sub}</p>
  </div>
);

export default Dashboard;