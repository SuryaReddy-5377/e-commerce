import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    category: "",
    stock: "",
  });

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchOrders = () => {
    axios
      .get("http://localhost:5000/api/orders", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => setOrders(res.data));
  };

  useEffect(() => {
    fetchOrders();
    fetchProducts();
  }, []);

  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/api/orders/${id}`, { status }, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
    fetchOrders();
  };

 const handleCreateProduct = async (e) => {
  e.preventDefault();

  try {
    if (editingId) {
      await axios.put(
        `http://localhost:5000/api/products/${editingId}`,
        newProduct,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      fetchProducts();

setNewProduct({
  name: "",
  description: "",
  price: "",
  image: "",
  category: "",
  stock: "",
});

setEditingId(null);

    } else {
      await axios.post(
        "http://localhost:5000/api/products",
        newProduct,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      alert("✅ Product Published Successfully!");
    }

    fetchProducts();

    setNewProduct({
      name: "",
      description: "",
      price: "",
      image: "",
      category: "",
      stock: "",
    });

  } catch (err) {
    alert(err.response?.data?.message || "Operation Failed");
  }
};
const handleEdit = (product) => {
  setEditingId(product._id);

  setNewProduct({
    name: product.name,
    description: product.description,
    price: product.price,
    image: product.image,
    category: product.category,
    stock: product.stock,
  });
};

const handleDelete = async (id) => {
  if (!window.confirm("Delete this product?")) return;

  try {
    await axios.delete(
      `http://localhost:5000/api/products/${id}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    alert("🗑 Product Deleted");
    fetchProducts();

  } catch (err) {
    alert(err.response?.data?.message || "Delete Failed");
  }
};
  return (
    <div className="max-w-7xl mx-auto py-12 px-6 grid grid-cols-1 lg:grid-cols-3 gap-10">
      {/* Product Creator Form */}
      <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm h-fit">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Add Store Product</h3>
        <form onSubmit={handleCreateProduct} className="space-y-4">
          <input type="text" placeholder="Product Title" className="w-full border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-blue-500" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} required />
          <input type="text" placeholder="Category" className="w-full border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-blue-500" value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} required />
          <input type="number" placeholder="Price ($)" className="w-full border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-blue-500" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} required />
          <input
  type="number"
  placeholder="Stock Quantity"
  className="w-full border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-blue-500"
  value={newProduct.stock}
  onChange={(e) =>
    setNewProduct({ ...newProduct, stock: e.target.value })
  }
  required
/>
          <input type="text" placeholder="Image URL (Unsplash link)" className="w-full border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-blue-500" value={newProduct.image} onChange={e => setNewProduct({...newProduct, image: e.target.value})} required />
          <textarea placeholder="Product description text..." className="w-full border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-blue-500 h-24" value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} required></textarea>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl text-sm transition">{editingId ? "Update Product" : "Publish Product"}</button>
        </form>
      </div>

      {/* Orders Tracking Manager System */}
      <div className="lg:col-span-2 bg-white border border-gray-100 p-6 rounded-2xl shadow-sm">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Manage Order Despatches & Deliveries</h3>
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order._id} className="border border-gray-100 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-bold text-sm text-gray-800">User: {order.user?.name || 'Guest Account'}</p>
                <p className="text-xs text-gray-400 font-mono">{order._id}</p>
                <p className="text-sm font-bold mt-2 text-blue-600">Total Amount: ${order.totalAmount}</p>
              </div>
              <select value={order.status} onChange={(e) => updateStatus(order._id, e.target.value)} className="border border-gray-200 bg-gray-50 rounded-lg px-3 py-1.5 text-sm font-medium focus:outline-none">
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          ))}
          <div className="lg:col-span-3 bg-white border border-gray-100 p-6 rounded-2xl shadow-sm mt-6">
  <h3 className="text-xl font-bold mb-4">Published Products</h3>

  {products.length === 0 ? (
    <p className="text-gray-500">No products found.</p>
  ) : (
    <table className="w-full border-collapse">
      <thead>
  <tr className="border-b">
    <th className="text-left p-2">Image</th>
    <th className="text-left p-2">Name</th>
    <th className="text-left p-2">Price</th>
    <th className="text-left p-2">Stock</th>
    <th className="text-left p-2">Actions</th>
  </tr>
</thead>
      <tbody>
        {products.map((product) => (
          <tr key={product._id} className="border-b">
            <td className="p-2">
              <img
                src={product.image}
                alt={product.name}
                className="w-16 h-16 object-cover rounded"
              />
            </td>

            <td className="p-2">{product.name}</td>

            <td className="p-2">${product.price}</td>

            <td className="p-2">{product.stock}</td>

<td className="p-2 space-x-2">
  <button
    onClick={() => handleEdit(product)}
    className="bg-yellow-500 text-white px-3 py-1 rounded"
  >
    Edit
  </button>

  <button
    onClick={() => handleDelete(product._id)}
    className="bg-red-600 text-white px-3 py-1 rounded"
  >
    Delete
  </button>
</td>
          </tr>
        ))}
      </tbody>
    </table>
  )}
</div>
        </div>
      </div>
    </div>
  );
}