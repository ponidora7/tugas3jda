// pages/api/products.js

import { v4 as uuidv4 } from 'uuid';

let products = [
  { id: '1', name: 'Laptop', price: 12000000 },
  { id: '2', name: 'Keyboard', price: 500000 },
  { id: '3', name: 'Mouse', price: 300000 },
];

export default function handler(req, res) {
  if (req.method === 'GET') {
    return res.status(200).json(products);
  }

  if (req.method === 'POST') {
    const { name, price } = req.body;
    if (!name || !price) {
      return res.status(400).json({ message: 'Name and price are required' });
    }
    const newProduct = { id: uuidv4(), name, price };
    products.push(newProduct);
    return res.status(201).json(newProduct);
  }

  if (req.method === 'PUT') {
    const { id, name, price } = req.body;
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }
    products[index] = { ...products[index], name, price };
    return res.status(200).json(products[index]);
  }

  if (req.method === 'DELETE') {
    const { id } = req.body;
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }
    products.splice(index, 1);
    return res.status(200).json({ message: 'Product deleted successfully' });
  }

  res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
  return res.status(405).end(`Method ${req.method} Not Allowed`);
}