// pages/products.js

import { useState, useEffect } from 'react';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [editingId, setEditingId] = useState(null);

  const fetchProducts = async () => {
    const res = await fetch('/api/products');
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    await fetch('/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, price: Number(price) }),
    });
    setName('');
    setPrice('');
    fetchProducts();
  };

  const handleDeleteProduct = async (id) => {
    await fetch('/api/products', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id }),
    });
    fetchProducts();
  };

  const startEditing = (product) => {
    setEditingId(product.id);
    setName(product.name);
    setPrice(product.price);
  };

  const handleEditProduct = async (e) => {
    e.preventDefault();
    await fetch('/api/products', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id: editingId, name, price: Number(price) }),
    });
    setEditingId(null);
    setName('');
    setPrice('');
    fetchProducts();
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
      <h1>Manajemen Produk</h1>

      <form onSubmit={editingId ? handleEditProduct : handleAddProduct} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Nama Produk"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ marginRight: '10px', padding: '8px' }}
        />
        <input
          type="number"
          placeholder="Harga"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
          style={{ marginRight: '10px', padding: '8px' }}
        />
        <button type="submit" style={{ padding: '8px 12px' }}>
          {editingId ? 'Update Produk' : 'Tambah Produk'}
        </button>
        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setName('');
              setPrice('');
            }}
            style={{ padding: '8px 12px', marginLeft: '10px', backgroundColor: 'gray' }}
          >
            Batal
          </button>
        )}
      </form>

      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {products.map((product) => (
          <li key={product.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ccc', padding: '10px 0' }}>
            <span>
              {product.name} - Rp{product.price.toLocaleString('id-ID')}
            </span>
            <div>
              <button onClick={() => startEditing(product)} style={{ marginRight: '10px' }}>
                Edit
              </button>
              <button onClick={() => handleDeleteProduct(product.id)}>Hapus</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}