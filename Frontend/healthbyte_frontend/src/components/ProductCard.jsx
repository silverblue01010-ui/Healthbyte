import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div className="border-2 border-green-600 rounded-2xl overflow-hidden bg-white shadow-md w-70">
      
      {/* IMAGE */}
      <div className="h-40 flex items-center justify-center">
        <img 
          src={product.image_url} 
          alt={product.product_name}
          className="h-24 object-contain" 
        />
      </div>

      {/* DETAILS */}
      <div className="bg-green-100 p-3">
        <h2 className="font-bold">{product.product_name}</h2>
        <p className="text-sm">{product.product_brand}</p>
        <p className=""><b>₹ {product.price}</b></p>

        {/* BUTTON */}
        <button
          onClick={() =>
            navigate(`/dashboard/view/${product.product_id}`, {
              state: product,
            })
          }
          className="mt-2 w-full bg-green-600 text-white rounded-full py-1 
                     hover:bg-green-700 active:scale-95 transition"
        >
          View
        </button>
      </div>

    </div>
  );
}