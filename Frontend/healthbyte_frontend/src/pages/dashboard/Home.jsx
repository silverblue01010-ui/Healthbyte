import ProductCard from "../../components/ProductCard";
import { products } from "../../assets/data";
import { useState, useEffect } from "react";

export default function Home() {

  const [search, setSearch] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(products);

  // 🔥 LIVE SEARCH (auto filter while typing)
  useEffect(() => {
    const result = products.filter((p) =>
      p.product_id.toLowerCase().includes(search.toLowerCase()) ||
      p.product_name.toLowerCase().includes(search.toLowerCase()) ||
      p.product_brand.toLowerCase().includes(search.toLowerCase())
    );

    setFilteredProducts(result);
  }, [search]);

  return (
    <>
      {/* 🔍 SEARCH BAR */}
      <div className="flex justify-end mb-5">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by ID, Name, Brand..."
          className="p-2 border rounded w-64 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      {/* 📦 PRODUCT GRID */}
      <div className="mx-10 flex flex-wrap gap-5">

        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => (
            <ProductCard key={p.product_id} product={p} />
          ))
        ) : (
          <div className="w-full text-center text-red-500 text-lg">
            No Product Found 🚫
          </div>
        )}

      </div>
    </>
  );
}