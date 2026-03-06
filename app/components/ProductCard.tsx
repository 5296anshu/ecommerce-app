import React from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

function ProductCard({ product }: { product: Product }) {
  // product changes will trigger rerender; console only for dev
  console.log("Rendering ProductCard for:", product.name);
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition-shadow duration-200">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded"
      />
      <h2 className="text-lg font-bold mt-2 truncate">{product.name}</h2>
      <p className="text-gray-700">${product.price}</p>
      <button className="bg-blue-600 text-white px-4 py-2 mt-2 rounded w-full">
        Add to Cart
      </button>
    </div>
  );
}

export default React.memo(ProductCard);
