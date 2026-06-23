import axios from 'axios';

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000') + '/api';


export const getDevices = () => axios.get(`${API_URL}/devices`);
export const getTrafficLogs = () => axios.get(`${API_URL}/traffic/logs`);
export const getAlerts = () => axios.get(`${API_URL}/alerts`);
export const getReports = () => axios.get(`${API_URL}/reports`);

export const addDevice = (device) => axios.post(`${API_URL}/devices`, device);
export const updateDevice = (id, device) => axios.put(`${API_URL}/devices/${id}`, device);
export const deleteDevice = (id) => axios.delete(`${API_URL}/devices/${id}`);

export const resolveAlert = (id) => axios.put(`${API_URL}/alerts/${id}/resolve`);
