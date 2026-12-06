import { useState, useEffect } from 'react';

export default function Dashboard({ token, onLogout }) {
  const [logs, setLogs] = useState([]);
  const [users, setUsers] = useState([]);

  // Fetch Audit Logs (This is where the XSS will execute!)
  const fetchLogs = async () => {
    const res = await fetch('http://localhost:3000/api/audit/logs');
    const data = await res.json();
    setLogs(data);
  };

  // Fetch Admin Users (Demonstrating Broken Access Control)
  const fetchUsers = async () => {
    const res = await fetch('http://localhost:3000/api/admin/users', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    fetchLogs();
    fetchUsers();
  }, []);

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>SecurePAY Dashboard (Admin)</h2>
        <button onClick={onLogout} style={{ padding: '8px 16px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Logout
        </button>
      </div>

      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        {/* Users Section */}
        <div style={{ flex: 1, border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
          <h3>All Users (Admin Only)</h3>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {users.map(u => (
              <li key={u.id} style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>
                <strong>{u.email}</strong> - <span style={{ color: u.role === 'admin' ? 'red' : 'green' }}>{u.role}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Audit Logs Section */}
        <div style={{ flex: 1, border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
          <h3>Audit Logs</h3>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {logs.map(log => (
              <li key={log.id} style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>
                User {log.user_id}: {log.action}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}