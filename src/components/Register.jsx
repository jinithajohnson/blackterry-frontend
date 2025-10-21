import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


const Register = () => {
  const [form, setForm] = useState({ name: '', phone: '', email: '' });
  const nav = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      const res = await axios.post('https://blackterry-back-end.onrender.com/api/user-auth/register', form);
      if (res.data.status === 'success') {
        alert('Registered! Redirecting to OTP verification.');
        nav('/verify', { state: { phone: form.phone } });
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      console.log(err);
      alert('Registration failed');
    }
  };

  return (
    <div>
      
      <div className="container mt-4" style={{ maxWidth: 500 }}>
        <h3>Register</h3>
        <input type="text" placeholder="Name" className="form-control mb-2" name="name" value={form.name} onChange={handleChange} />
        <input type="text" placeholder="Phone" className="form-control mb-2" name="phone" value={form.phone} onChange={handleChange} />
        <input type="email" placeholder="Email" className="form-control mb-2" name="email" value={form.email} onChange={handleChange} />
        <button className="btn btn-primary" onClick={handleSubmit}>Register</button>
      </div>
    </div>
  );
};

export default Register;
