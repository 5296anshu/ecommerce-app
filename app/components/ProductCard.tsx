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
      <img src={"https://cdn.pixabay.com/photo/2023/05/06/01/34/t-shirt-7973404_1280.jpg"} alt={product.name} className="w-full h-48 object-cover"/>
      <h2 className="text-lg font-bold">{product.name}</h2>
      <p>${product.price}</p>
      <button className="bg-blue-600 text-white px-4 py-2 mt-2 rounded">
        Add to Cart
      </button>
    </div>
  );
}
