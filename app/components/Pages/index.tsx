import ProductCard from "../ProductCard";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

export default function Home() {
  const products: Product[] = [
    { id: 1, name: "T-Shirt", price: 20, image: "https://via.placeholder.com/300x200?text=T-Shirt" },
    { id: 2, name: "Shoes", price: 50, image: "https://via.placeholder.com/300x200?text=Shoes" },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 p-6">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
