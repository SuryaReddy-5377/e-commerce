import { useCart } from '../context/CartContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const { cart, removeFromCart, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    const token = localStorage.getItem('token');
    if (!token) return navigate('/login');

    const orderItems = cart.map(item => ({ product: item._id, quantity: item.quantity }));
    
    try {
      await axios.post('http://localhost:5000/api/orders', { items: orderItems, totalAmount }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('⚡ Order Processed and Tracked Successfully!');
      clearCart();
      navigate('/dashboard');
    } catch (err) {
      alert('Error creating order');
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-8">Shopping Bag</h2>
      {cart.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
          <p className="text-gray-500 text-lg">Your bag is entirely empty.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {cart.map(item => (
            <div key={item._id} className="flex items-center justify-between border-b border-gray-100 pb-6">
              <div className="flex items-center gap-4">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl" />
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">{item.name}</h4>
                  <p className="text-gray-500 text-sm">Qty: {item.quantity}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-xl text-gray-900">${item.price * item.quantity}</p>
                <button onClick={() => removeFromCart(item._id)} className="text-red-500 text-sm font-medium hover:underline mt-1">Remove</button>
              </div>
            </div>
          ))}
          <div className="bg-gray-50 p-6 rounded-2xl flex justify-between items-center mt-8 border border-gray-100">
            <div>
              <p className="text-sm text-gray-500 font-medium">Grand Total</p>
              <h3 className="text-3xl font-black text-gray-900">${totalAmount}</h3>
            </div>
            <button onClick={handleCheckout} className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3.5 rounded-xl transition shadow-md">
              Proceed to Secure Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}