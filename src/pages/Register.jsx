// import { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// function Register() {
//   const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user' });
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post('http://localhost:5000/register', formData);
//       alert("Account ban gaya! Ab login karo.");
//       navigate('/login');
//     } catch (err) {
//       alert(err.response.data.message || "Registration failed");
//     }
//   };

//   return (
//     <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '10px' }}>
//       <h2>Create Account 👤</h2>
//       <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
//         <input type="text" placeholder="Full Name" onChange={(e) => setFormData({...formData, name: e.target.value})} required style={{ padding: '10px' }} />
//         <input type="email" placeholder="Email" onChange={(e) => setFormData({...formData, email: e.target.value})} required style={{ padding: '10px' }} />
//         <input type="password" placeholder="Password" onChange={(e) => setFormData({...formData, password: e.target.value})} required style={{ padding: '10px' }} />
//         <select onChange={(e) => setFormData({...formData, role: e.target.value})} style={{ padding: '10px' }}>
//           <option value="user">User (Customer)</option>
//           <option value="admin">Admin (Shop Owner)</option>
//         </select>
//         <button type="submit" style={{ padding: '10px', background: '#646cff', color: 'white', border: 'none', cursor: 'pointer' }}>Sign Up</button>
//       </form>
//     </div>
//   );
// }

// export default Register;

import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user' });
  const navigate = useNavigate();

  // ✅ LOCALHOST HATA KAR RENDER KA LINK DALA
  const BACKEND_URL = "https://mobilehub-backend.onrender.com";

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // ✅ URL UPDATE KAR DIYA
      await axios.post(`${BACKEND_URL}/register`, formData);
      alert("Account ban gaya! Ab login karo.");
      navigate('/login');
    } catch (err) {
      // Optional: safe check for error response
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '10px' }}>
      <h2>Create Account 👤</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input type="text" placeholder="Full Name" onChange={(e) => setFormData({...formData, name: e.target.value})} required style={{ padding: '10px' }} />
        <input type="email" placeholder="Email" onChange={(e) => setFormData({...formData, email: e.target.value})} required style={{ padding: '10px' }} />
        <input type="password" placeholder="Password" onChange={(e) => setFormData({...formData, password: e.target.value})} required style={{ padding: '10px' }} />
        <select onChange={(e) => setFormData({...formData, role: e.target.value})} style={{ padding: '10px' }}>
          <option value="user">User (Customer)</option>
          <option value="admin">Admin (Shop Owner)</option>
        </select>
        <button type="submit" style={{ padding: '10px', background: '#646cff', color: 'white', border: 'none', cursor: 'pointer' }}>Sign Up</button>
      </form>
    </div>
  );
}

export default Register;