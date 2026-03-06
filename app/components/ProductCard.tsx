interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

export default function ProductCard({ product }: { product: Product }) {
  console.log("Rendering ProductCard for:", product.name,product.image);
  return (
    <div className="border p-4 rounded shadow">
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover"/>
      <h2 className="text-lg font-bold">{product.name}</h2>
      <p>${product.price}</p>
      <button className="bg-blue-600 text-white px-4 py-2 mt-2 rounded">
        Add to Cart
      </button>
    </div>
  );
}
