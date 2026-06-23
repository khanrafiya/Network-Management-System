import React, { useEffect, useState } from 'react';
import { getDevices, addDevice, deleteDevice } from '../services/api';
import { Plus, Trash2, ShieldCheck, ShieldAlert, Cpu, Search, X } from 'lucide-react';

const Devices = () => {
  const [devices, setDevices] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const [newDevice, setNewDevice] = useState({ name: '', ipAddress: '', macAddress: '', status: 'online' });

  useEffect(() => { fetchDevices(); }, []);

  const fetchDevices = async () => {
    const { data } = await getDevices();
    setDevices(data);
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    await addDevice(newDevice);
    setShowModal(false);
    setNewDevice({ name: '', ipAddress: '', macAddress: '', status: 'online' });
    fetchDevices();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Remove this device?')) {
      await deleteDevice(id);
      fetchDevices();
    }
  };

  const filtered = devices.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.ipAddress.includes(search) ||
    d.macAddress.includes(search)
  );

  const online = devices.filter(d => d.status === 'online').length;
  const offline = devices.filter(d => d.status === 'offline').length;

  return (
    <div className="animate-fade" style={{ padding: '2rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700 }}>Devices</h1>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>Manage connected infrastructure</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={16} /> Add Device
        </button>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { label: 'Total', value: devices.length, color: 'var(--accent-primary)' },
          { label: 'Online', value: online, color: 'var(--success)' },
          { label: 'Offline', value: offline, color: 'var(--danger)' },
        ].map(s => (
          <div key={s.label} className="glass-card" style={{ padding: '1rem 1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span style={{ fontSize: '1.6rem', fontWeight: 700, color: s.color }}>{s.value}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: '1rem', maxWidth: '300px' }}>
        <Search size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
        <input
          type="text"
          placeholder="Search devices..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            width: '100%', padding: '0.6rem 1rem 0.6rem 2.2rem',
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: '8px', color: 'var(--text-main)', outline: 'none', fontSize: '0.85rem'
          }}
        />
      </div>

      {/* Table */}
      <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)', background: 'rgba(255,255,255,0.01)' }}>
              {['Device', 'IP Address', 'MAC Address', 'Status', ''].map(h => (
                <th key={h} style={{ padding: '0.9rem 1.2rem', textAlign: 'left', fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(device => (
              <tr key={device._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.01)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <td style={td}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                    <div style={{ padding: '0.5rem', borderRadius: '8px', background: 'var(--bg-hover)' }}>
                      <Cpu size={15} color="var(--accent-primary)" />
                    </div>
                    <span style={{ fontWeight: 500, fontSize: '0.88rem' }}>{device.name}</span>
                  </div>
                </td>
                <td style={{ ...td, fontFamily: 'JetBrains Mono, monospace', fontSize: '0.82rem', color: 'var(--accent-primary)' }}>{device.ipAddress}</td>
                <td style={{ ...td, fontFamily: 'JetBrains Mono, monospace', fontSize: '0.82rem', color: 'var(--text-dim)' }}>{device.macAddress}</td>
                <td style={td}>
                  <span className={`badge ${device.status === 'online' ? 'badge-success' : 'badge-danger'}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                    {device.status === 'online' ? <ShieldCheck size={11} /> : <ShieldAlert size={11} />}
                    {device.status.toUpperCase()}
                  </span>
                </td>
                <td style={td}>
                  <button className="btn btn-danger" style={{ padding: '0.35rem 0.7rem', fontSize: '0.78rem' }} onClick={() => handleDelete(device._id)}>
                    <Trash2 size={13} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-dim)', fontSize: '0.85rem' }}>
            No devices found
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-card animate-fade" style={{ width: '420px', padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontWeight: 600 }}>Add New Device</h3>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { label: 'Device Name', key: 'name', placeholder: 'e.g. Core Switch' },
                { label: 'IP Address', key: 'ipAddress', placeholder: 'e.g. 192.168.1.1' },
                { label: 'MAC Address', key: 'macAddress', placeholder: 'e.g. 00:1A:2B:3C:4D:5E' },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ fontSize: '0.78rem', color: 'var(--text-dim)', display: 'block', marginBottom: '0.4rem' }}>{f.label}</label>
                  <input
                    type="text" placeholder={f.placeholder} required
                    value={newDevice[f.key]}
                    onChange={e => setNewDevice({ ...newDevice, [f.key]: e.target.value })}
                    style={{ width: '100%', padding: '0.7rem 0.9rem', background: 'var(--bg-hover)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text-main)', outline: 'none', fontSize: '0.88rem' }}
                  />
                </div>
              ))}
              <div>
                <label style={{ fontSize: '0.78rem', color: 'var(--text-dim)', display: 'block', marginBottom: '0.4rem' }}>Status</label>
                <select
                  value={newDevice.status}
                  onChange={e => setNewDevice({ ...newDevice, status: e.target.value })}
                  style={{ width: '100%', padding: '0.7rem 0.9rem', background: 'var(--bg-hover)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text-main)', outline: 'none', fontSize: '0.88rem' }}
                >
                  <option value="online">Online</option>
                  <option value="offline">Offline</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '0.8rem', marginTop: '0.5rem' }}>
                <button type="button" className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Add Device</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const td = { padding: '1rem 1.2rem', fontSize: '0.88rem' };

export default Devices;