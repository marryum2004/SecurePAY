import { useState } from 'react';
import Dashboard from './Dashboard';
import './App.css';

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [token, setToken] = useState(null); // Store token here

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('Processing...');

    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    const bodyData = isLogin 
      ? { email, password } 
      : { email, password, full_name: name, role: 'admin' }; // Role admin for testing

    try {
      const response = await fetch(`http://localhost:3000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyData)
      });
      const data = await response.json();

      if (response.ok) {
        if (isLogin) {
          setToken(data.token); // Save token to state
        } else {
          setMessage('Registered successfully! Please log in.');
          setIsLogin(true);
        }
      } else {
        setMessage(`Error: ${data.error}`);
      }
    } catch (err) {
      setMessage('Network error. Is the backend running?');
    }
  };

  const handleLogout = () => {
    setToken(null);
    setEmail('');
    setPassword('');
    setMessage('');
  };

  // If we have a token, show the Dashboard!
  if (token) {
    return <Dashboard token={token} onLogout={handleLogout} />;
  }

  // Otherwise, show the Login/Register form
  return (
    <div className="container">
      <h2>SecurePAY {isLogin ? 'Login' : 'Register'}</h2>
      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
        )}
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">{isLogin ? 'Login' : 'Register'}</button>
      </form>
      
      <p className="message">{message}</p>
      
      <button className="toggle-btn" onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? 'Need an account? Register' : 'Already have an account? Login'}
      </button>
    </div>
  );
}

export default App;