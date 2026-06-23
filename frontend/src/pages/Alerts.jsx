import React, { useEffect, useState } from 'react';
import { getAlerts, resolveAlert } from '../services/api';
import { CheckCircle, AlertTriangle, ShieldX, Clock, ShieldCheck, Filter } from 'lucide-react';

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAlerts();
    const interval = setInterval(fetchAlerts, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchAlerts = async () => {
    const { data } = await getAlerts();
    setAlerts(data);
    setLoading(false);
  };

  const handleResolve = async (id) => {
    await resolveAlert(id);
    fetchAlerts();
  };

  const filtered = alerts.filter(a => {
    if (filter === 'active') return a.status === 'active';
    if (filter === 'resolved') return a.status === 'resolved';
    return true;
  });

  const activeCount = alerts.filter(a => a.status === 'active').length;
  const resolvedCount = alerts.filter(a => a.status === 'resolved').length;

  return (
    <div className="animate-fade" style={{ padding: '2rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700 }}>Alerts</h1>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>Incident response and threat management</p>
        </div>
        <span className="badge badge-info pulse">● Auto-refresh 5s</span>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { label: 'Total', value: alerts.length, color: 'var(--accent-primary)' },
          { label: 'Active', value: activeCount, color: 'var(--danger)' },
          { label: 'Resolved', value: resolvedCount, color: 'var(--success)' },
        ].map(s => (
          <div key={s.label} className="glass-card" style={{ padding: '1rem 1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span style={{ fontSize: '1.6rem', fontWeight: 700, color: s.color }}>{s.value}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        {['all', 'active', 'resolved'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '0.45rem 1rem',
              borderRadius: '6px',
              border: '1px solid',
              borderColor: filter === f ? 'var(--accent-primary)' : 'var(--border)',
              background: filter === f ? 'rgba(0,212,255,0.08)' : 'transparent',
              color: filter === f ? 'var(--accent-primary)' : 'var(--text-dim)',
              cursor: 'pointer',
              fontSize: '0.82rem',
              fontWeight: 500,
              textTransform: 'capitalize'
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Alerts List */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-dim)' }}>Loading...</div>
      ) : filtered.length === 0 ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '4rem' }}>
          <ShieldCheck size={40} color="var(--success)" style={{ marginBottom: '1rem' }} />
          <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>No alerts found</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          {filtered.map(alert => (
            <div key={alert._id} className="glass-card" style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '1.2rem 1.5rem',
              borderLeft: `3px solid ${alert.status === 'resolved' ? 'var(--success)' : alert.severity === 'high' ? 'var(--danger)' : 'var(--warning)'}`,
              opacity: alert.status === 'resolved' ? 0.65 : 1
            }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{
                  padding: '0.7rem', borderRadius: '10px',
                  background: alert.status === 'resolved' ? 'rgba(63,185,80,0.08)' : alert.severity === 'high' ? 'rgba(248,81,73,0.08)' : 'rgba(210,153,34,0.08)'
                }}>
                  {alert.status === 'resolved'
                    ? <CheckCircle size={20} color="var(--success)" />
                    : alert.severity === 'high'
                      ? <ShieldX size={20} color="var(--danger)" />
                      : <AlertTriangle size={20} color="var(--warning)" />
                  }
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.3rem' }}>
                    <h3 style={{ fontSize: '0.92rem', fontWeight: 600 }}>{alert.type}</h3>
                    <span className={`badge ${alert.severity === 'high' ? 'badge-danger' : 'badge-warning'}`}>
                      {alert.severity.toUpperCase()}
                    </span>
                    {alert.status === 'resolved' && (
                      <span className="badge badge-success">RESOLVED</span>
                    )}
                  </div>
                  <p style={{ color: 'var(--text-dim)', fontSize: '0.82rem' }}>{alert.message}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.4rem' }}>
                    <Clock size={11} />
                    {new Date(alert.createdAt).toLocaleString()}
                  </div>
                </div>
              </div>
              {alert.status === 'active' && (
                <button className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '0.45rem 0.9rem', whiteSpace: 'nowrap' }} onClick={() => handleResolve(alert._id)}>
                  <CheckCircle size={14} /> Resolve
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Alerts;