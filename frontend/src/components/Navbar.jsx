import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cart } = useCart();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="text-2xl font-black tracking-tight text-blue-600">⚡ ThiranexShop</Link>
        
        <div className="flex items-center gap-6">
          <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium transition">Shop</Link>
          <Link to="/cart" className="text-gray-600 hover:text-blue-600 font-medium transition relative">
            Cart <span className="ml-1 bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full">{cart.length}</span>
          </Link>
          
          {token ? (
            <>
              {role === 'admin' ? (
                <Link to="/admin" className="bg-purple-50 text-purple-700 px-4 py-2 rounded-lg font-semibold hover:bg-purple-100 transition">Admin Panel</Link>
              ) : (
                <Link to="/dashboard" className="text-gray-600 hover:text-blue-600 font-medium transition">My Orders</Link>
              )}
              <button onClick={logout} className="bg-gray-900 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-800 transition">Logout</button>
            </>
          ) : (
            <Link to="/login" className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition shadow-md">Sign In</Link>
          )}
        </div>
      </div>
    </nav>
  );
}