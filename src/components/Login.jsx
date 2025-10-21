import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


const Login = () => {
  const [phone, setPhone] = useState('');
  const nav = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post('https://blackterry-back-end.onrender.com/api/user-auth/login', { phone });
      if (res.data.status === 'success') {
        localStorage.setItem('token', res.data.token);
        alert('Login successful');
        nav('/home');
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      console.log(err);
      alert('Login failed');
    }
  };

  return (
    <div>
      
      <div className="container mt-4" style={{ maxWidth: 400 }}>
        <h3>Login</h3>
        <input type="text" placeholder="Phone" className="form-control mb-2" value={phone} onChange={e => setPhone(e.target.value)} />
        <button className="btn btn-primary" onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
};

export default Login;
