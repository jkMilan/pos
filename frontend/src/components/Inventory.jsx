import React, { useState, useEffect } from 'react';
import { fetchProducts, addProduct } from '../services/productService';

export default function Inventory() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [newProduct, setNewProduct] = useState({
    name: '', barcode: '', buying_price: '', selling_price: '', quantity: ''
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await fetchProducts();
      setProducts(data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setNewProduct({ ...newProduct, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await addProduct(newProduct);
      setNewProduct({ name: '', barcode: '', buying_price: '', selling_price: '', quantity: '' });
      loadProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="mt-8">
      {error && <div className="bg-red-500/10 border border-red-500 text-red-500 p-3 rounded mb-4">{error}</div>}
      
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 mb-8">
        <h2 className="text-xl font-bold text-white mb-4">Add New Product</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <input required name="name" value={newProduct.name} onChange={handleInputChange} placeholder="Product Name" className="px-4 py-2 bg-gray-900 border border-gray-700 rounded text-white" />
          <input required name="barcode" value={newProduct.barcode} onChange={handleInputChange} placeholder="Barcode" className="px-4 py-2 bg-gray-900 border border-gray-700 rounded text-white" />
          <input required type="number" step="0.01" name="buying_price" value={newProduct.buying_price} onChange={handleInputChange} placeholder="Buying Price" className="px-4 py-2 bg-gray-900 border border-gray-700 rounded text-white" />
          <input required type="number" step="0.01" name="selling_price" value={newProduct.selling_price} onChange={handleInputChange} placeholder="Selling Price" className="px-4 py-2 bg-gray-900 border border-gray-700 rounded text-white" />
          <input required type="number" name="quantity" value={newProduct.quantity} onChange={handleInputChange} placeholder="Quantity" className="px-4 py-2 bg-gray-900 border border-gray-700 rounded text-white" />
          <button type="submit" className="md:col-span-5 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded mt-2 transition">
            Save Product
          </button>
        </form>
      </div>

      <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
        <table className="w-full text-left text-sm text-gray-400">
          <thead className="bg-gray-900 text-gray-300 uppercase font-semibold">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Barcode</th>
              <th className="px-6 py-4 text-right">Selling Price</th>
              <th className="px-6 py-4 text-center">Stock</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="4" className="px-6 py-4 text-center">Loading inventory...</td></tr>
            ) : products.length === 0 ? (
              <tr><td colSpan="4" className="px-6 py-4 text-center">No products found. Add one above.</td></tr>
            ) : (
              products.map((p) => (
                <tr key={p.id} className="border-b border-gray-700 hover:bg-gray-700/50 transition">
                  <td className="px-6 py-4 text-white font-medium">{p.name}</td>
                  <td className="px-6 py-4 tracking-wider">{p.barcode}</td>
                  <td className="px-6 py-4 text-right">LKR {parseFloat(p.selling_price).toFixed(2)}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${p.quantity < 10 ? 'bg-red-500/20 text-red-500' : 'bg-green-500/20 text-green-500'}`}>
                      {p.quantity}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}