import React, { useEffect, useState } from 'react';
import { getDevices, getTrafficLogs, getAlerts } from '../services/api';
import { Download, FileText, Calendar, Shield, Activity, Cpu } from 'lucide-react';

const Reports = () => {
  const [devices, setDevices] = useState([]);
  const [logs, setLogs] = useState([]);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const [d, t, a] = await Promise.all([getDevices(), getTrafficLogs(), getAlerts()]);
      setDevices(d.data);
      setLogs(t.data);
      setAlerts(a.data);
    };
    fetch();
  }, []);

  const exportCSV = (filename, headers, rows) => {
    const content = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([content], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const reports = [
    {
      title: 'Device Inventory',
      desc: `${devices.length} total devices — ${devices.filter(d => d.status === 'online').length} online`,
      icon: <Cpu size={20} color="var(--accent-primary)" />,
      color: 'var(--accent-primary)',
      onExport: () => exportCSV(
        'devices',
        ['Name', 'IP Address', 'MAC Address', 'Status', 'Created'],
        devices.map(d => [d.name, d.ipAddress, d.macAddress, d.status, new Date(d.createdAt).toLocaleString()])
      )
    },
    {
      title: 'Traffic Logs',
      desc: `${logs.length} log entries recorded`,
      icon: <Activity size={20} color="var(--success)" />,
      color: 'var(--success)',
      onExport: () => exportCSV(
        'traffic',
        ['Source IP', 'Destination IP', 'Protocol', 'Bytes', 'Timestamp'],
        logs.map(l => [l.sourceIp, l.destinationIp, l.protocol, l.byteCount, new Date(l.timestamp).toLocaleString()])
      )
    },
    {
      title: 'Security Alerts',
      desc: `${alerts.filter(a => a.status === 'active').length} active — ${alerts.filter(a => a.status === 'resolved').length} resolved`,
      icon: <Shield size={20} color="var(--danger)" />,
      color: 'var(--danger)',
      onExport: () => exportCSV(
        'alerts',
        ['Type', 'Message', 'Severity', 'Status', 'Created'],
        alerts.map(a => [a.type, a.message, a.severity, a.status, new Date(a.createdAt).toLocaleString()])
      )
    },
  ];

  return (
    <div className="animate-fade" style={{ padding: '2rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 700 }}>Reports</h1>
        <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>Export system data and compliance reports</p>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
        {[
          { label: 'Total Devices', value: devices.length, color: 'var(--accent-primary)' },
          { label: 'Traffic Entries', value: logs.length, color: 'var(--success)' },
          { label: 'Total Alerts', value: alerts.length, color: 'var(--danger)' },
        ].map(s => (
          <div key={s.label} className="glass-card" style={{ padding: '1.2rem' }}>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: '0.5rem' }}>{s.label}</p>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, color: s.color }}>{s.value}</h2>
          </div>
        ))}
      </div>

      {/* Report Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {reports.map(r => (
          <div key={r.title} className="glass-card" style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '1.3rem 1.5rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '0.8rem', borderRadius: '10px', background: `${r.color}10` }}>
                {r.icon}
              </div>
              <div>
                <h4 style={{ fontWeight: 600, fontSize: '0.95rem' }}>{r.title}</h4>
                <p style={{ color: 'var(--text-dim)', fontSize: '0.8rem', marginTop: '0.2rem' }}>{r.desc}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.73rem', marginTop: '0.3rem' }}>
                  <Calendar size={11} />
                  Generated: {new Date().toLocaleDateString()}
                </div>
              </div>
            </div>
            <button className="btn btn-outline" style={{ fontSize: '0.82rem' }} onClick={r.onExport}>
              <Download size={14} /> Export CSV
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reports;