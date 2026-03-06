import ProductCard from "../ProductCard";

export default function Home() {
  const products = [
    { id: 1, name: "T-Shirt", price: 20, image: "https://cdn.pixabay.com/photo/2023/05/06/01/34/t-shirt-7973404_1280.jpg" },
    { id: 2, name: "Shoes", price: 50, image: "https://cdn.pixabay.com/photo/2023/05/06/01/34/shoes-7973405_1280.jpg" },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 p-6">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
