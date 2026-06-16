import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/register', { name, email, password, role: 'user' });
      alert('Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 bg-gray-50">
      <div className="bg-white border border-gray-100 p-8 rounded-2xl shadow-sm w-full max-w-md">
        <h3 className="text-2xl font-black text-gray-900 mb-2">Create Account</h3>
        <p className="text-sm text-gray-400 mb-6">Join ThiranexShop marketplace today.</p>
        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="text-xs uppercase font-bold text-gray-500 tracking-wider">Full Name</label>
            <input type="text" className="w-full border border-gray-200 mt-1 px-4 py-2.5 rounded-xl text-sm focus:outline-blue-500" value={name} onChange={e => setName(e.target.value)} required />
          </div>
          <div>
            <label className="text-xs uppercase font-bold text-gray-500 tracking-wider">Email Address</label>
            <input type="email" className="w-full border border-gray-200 mt-1 px-4 py-2.5 rounded-xl text-sm focus:outline-blue-500" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div>
            <label className="text-xs uppercase font-bold text-gray-500 tracking-wider">Password</label>
            <input type="password" className="w-full border border-gray-200 mt-1 px-4 py-2.5 rounded-xl text-sm focus:outline-blue-500" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition shadow-md mt-2">Sign Up</button>
        </form>
        <p className="text-sm text-gray-500 mt-4 text-center">Already have an account? <Link to="/login" className="text-blue-600 font-medium hover:underline">Log In</Link></p>
      </div>
    </div>
  );
}