'use client';

import { useEffect, useState } from 'react';
import ProductCard from "../ProductCard";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [newProduct, setNewProduct] = useState<Omit<Product, 'id'>>({
    name: '',
    price: 0,
    image: '',
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    const res = await fetch('/api/products');
    const data = await res.json();
    setProducts(data);
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProduct),
    });
    const created: Product = await res.json();
    setProducts((prev) => [...prev, created]);
    setNewProduct({ name: '', price: 0, image: '' });
  }

  async function handleDelete(id: number) {
    await fetch(`/api/products/${id}`, { method: 'DELETE' });
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  async function handleUpdate(id: number, updated: Partial<Omit<Product, 'id'>>) {
    const res = await fetch(`/api/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    });
    const product: Product = await res.json();
    setProducts((prev) => prev.map((p) => (p.id === id ? product : p)));
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Product List (CRUD via API)</h1>

      <form onSubmit={handleCreate} className="mb-6 space-y-2">
        <div>
          <input
            type="text"
            placeholder="Name"
            value={newProduct.name}
            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
            className="border p-1"
            required
          />
        </div>
        <div>
          <input
            type="number"
            placeholder="Price"
            value={newProduct.price}
            onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
            className="border p-1"
            required
          />
        </div>
        <div>
          <input
            type="text"
            placeholder="Image URL"
            value={newProduct.image}
            onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
            className="border p-1"
            required
          />
        </div>
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">
          Create Product
        </button>
      </form>

      <div className="grid grid-cols-2 gap-4">
        {products.map((p) => (
          <div key={p.id} className="relative">
            <ProductCard product={p} />
            <button
              onClick={() => handleDelete(p.id)}
              className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded text-xs"
            >
              Delete
            </button>
            <button
              onClick={() => {
                const name = prompt('New name', p.name);
                const price = prompt('New price', p.price.toString());
                const image = prompt('New image URL', p.image);
                if (name && price && image) {
                  handleUpdate(p.id, { name, price: Number(price), image });
                }
              }}
              className="absolute top-2 left-2 bg-yellow-500 text-black px-2 py-1 rounded text-xs"
            >
              Edit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
