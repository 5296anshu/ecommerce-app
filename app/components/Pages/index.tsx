'use client';

import React, { useEffect, useState, useCallback, memo } from 'react';
import ProductCard from "../ProductCard";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

// form component memoized
const ProductForm = memo(function ProductForm({ onCreate }: { onCreate: (p: Omit<Product, 'id'>) => void }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreate({ name, price, image });
    setName('');
    setPrice(0);
    setImage('');
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 space-y-2 max-w-md">
      <div>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-1 w-full"
          required
        />
      </div>
      <div>
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          className="border p-1 w-full"
          required
        />
      </div>
      <div>
        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="border p-1 w-full"
          required
        />
      </div>
      <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded w-full">
        Create Product
      </button>
    </form>
  );
});

const ProductGrid = memo(function ProductGrid({ products, onDelete, onEdit }: { products: Product[]; onDelete: (id: number) => void; onEdit: (id: number, updated: Partial<Omit<Product, 'id'>>) => void; }) {
  return (
    <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <div key={p.id} className="relative">
          <ProductCard product={p} />
          <button
            onClick={() => onDelete(p.id)}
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
                onEdit(p.id, { name, price: Number(price), image });
              }
            }}
            className="absolute top-2 left-2 bg-yellow-500 text-black px-2 py-1 rounded text-xs"
          >
            Edit
          </button>
        </div>
      ))}
    </div>
  );
});

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = useCallback(async () => {
    const res = await fetch('/api/products');
    const data = await res.json();
    setProducts(data);
  }, []);

  const handleCreate = useCallback(async (newProd: Omit<Product, 'id'>) => {
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProd),
    });
    const created: Product = await res.json();
    setProducts((prev) => [...prev, created]);
  }, []);

  const handleDelete = useCallback(async (id: number) => {
    await fetch(`/api/products/${id}`, { method: 'DELETE' });
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const handleUpdate = useCallback(async (id: number, updated: Partial<Omit<Product, 'id'>>) => {
    const res = await fetch(`/api/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    });
    const product: Product = await res.json();
    setProducts((prev) => prev.map((p) => (p.id === id ? product : p)));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Product List (CRUD via API)</h1>
      <ProductForm onCreate={handleCreate} />
      <ProductGrid products={products} onDelete={handleDelete} onEdit={handleUpdate} />
    </div>
  );
}
