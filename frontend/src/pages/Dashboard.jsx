import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Dashboard() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/orders/myorders', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    }).then(res => setOrders(res.data));
  }, []);

  const getStatusColor = (status) => {
    if (status === 'Delivered') return 'bg-green-100 text-green-800';
    if (status === 'Shipped') return 'bg-blue-100 text-blue-800';
    return 'bg-amber-100 text-amber-800';
  };

  return (
    <div className="max-w-5xl mx-auto py-12 px-6">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Order Tracking Live Status</h2>
      <p className="text-gray-500 mb-8">Monitor your updates and dispatch phases securely.</p>
      
      <div className="space-y-6">
        {orders.map(order => (
          <div key={order._id} className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${getStatusColor(order.status)}`}>
                ● {order.status}
              </span>
              <p className="text-sm text-gray-400 mt-3 font-mono">ID: {order._id}</p>
              <p className="text-sm text-gray-600 font-medium mt-1">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            <div className="flex-1">
  <div className="text-right mb-4">
    <span className="text-2xl font-black text-gray-900">
      ${order.totalAmount}
    </span>
  </div>

  <div className="border-t pt-4">
    <h4 className="font-bold text-gray-800 mb-3">
      Ordered Products
    </h4>

    {order.items.map((item) => (
      <div
        key={item._id}
        className="flex justify-between py-2 border-b"
      >
        <div>
          <p className="font-semibold">
            {item.product?.name}
          </p>

          <p className="text-sm text-gray-500">
            Quantity : {item.quantity}
          </p>
        </div>

        <div className="font-bold text-blue-600">
          ${item.product?.price}
        </div>
      </div>
    ))}
  </div>
</div>

  <div className="mt-4 text-left">
    <h4 className="font-semibold text-gray-700 mb-2">
      Ordered Products
    </h4>

    {order.items.map((item) => (
      <div
        key={item._id}
        className="text-sm text-gray-600 border-t pt-2"
      >
        <p>
          <strong>{item.product?.name}</strong>
        </p>

        <p>Quantity: {item.quantity}</p>

        <p>
          Price: ${item.product?.price}
        </p>
      </div>
    ))}
  </div>
</div>
        ))}
      </div>
    </div>
  );
}