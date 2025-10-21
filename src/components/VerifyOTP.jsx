import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

const VerifyOTP = () => {
  const [otp, setOtp] = useState('');
  const nav = useNavigate();
  const location = useLocation();
  const phone = location.state?.phone || '';

  const handleVerify = async () => {
    try {
      const res = await axios.post('https://blackterry-back-end.onrender.com/api/user-auth/verify', { phone, otp });
      if (res.data.status === 'success') {
        alert('OTP Verified! You can login now.');
        nav('/login');
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      console.log(err);
      alert('OTP verification failed');
    }
  };

  return (
    <div>
     
      <div className="container mt-4" style={{ maxWidth: 400 }}>
        <h3>Verify OTP</h3>
        <input type="text" placeholder="Enter OTP" className="form-control mb-2" value={otp} onChange={e => setOtp(e.target.value)} />
        <button className="btn btn-primary" onClick={handleVerify}>Verify</button>
      </div>
    </div>
  );
};

export default VerifyOTP;
