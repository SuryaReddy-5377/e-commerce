import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Connects directly to the explicit auth backend route
      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      
      // Store session data locally
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);
      
      alert('Login Successful!');
      
      // Navigate users dynamically based on their access permissions
      if (res.data.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Authentication Failed');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 bg-gray-50">
      <div className="bg-white border border-gray-100 p-8 rounded-2xl shadow-sm w-full max-w-md">
        <h3 className="text-2xl font-black text-gray-900 mb-2">Welcome Back</h3>
        <p className="text-sm text-gray-400 mb-6">Login to manage items and check tracking status updates.</p>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-xs window-label uppercase font-bold text-gray-500 tracking-wider">Email Address</label>
            <input type="email" className="w-full border border-gray-200 mt-1 px-4 py-2.5 rounded-xl text-sm focus:outline-blue-500" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div>
            <label className="text-xs window-label uppercase font-bold text-gray-500 tracking-wider">Password</label>
            <input type="password" className="w-full border border-gray-200 mt-1 px-4 py-2.5 rounded-xl text-sm focus:outline-blue-500" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition shadow-md mt-2">Log In</button>
        </form>
        <p className="text-sm text-gray-500 mt-4 text-center">Don't have an account? <Link to="/register" className="text-blue-600 font-medium hover:underline">Register Here</Link></p>
      </div>
    </div>
  );
}