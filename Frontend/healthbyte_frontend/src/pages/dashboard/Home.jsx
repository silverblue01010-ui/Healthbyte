import ProductCard from "../../components/ProductCard";
import { useState, useEffect } from "react";
import axios from "axios"; 

export default function Home() {

  const [products, setProducts] = useState([]); 
  const [search, setSearch] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  

  // 🚀 FETCH FROM BACKEND
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => {
        setProducts(res.data);
        setFilteredProducts(res.data); // initial load
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  // 🔍 SEARCH FILTER
 useEffect(() => {
  const result = products.filter((p) =>
    (p.product_id || "").toLowerCase().includes(search.toLowerCase()) ||
    (p.product_name || "").toLowerCase().includes(search.toLowerCase()) ||
    (p.product_brand || "").toLowerCase().includes(search.toLowerCase())
  );

  setFilteredProducts(result);
}, [search, products]);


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
            No Product Found 
          </div>
        )}

      </div>
    </>
  );
}