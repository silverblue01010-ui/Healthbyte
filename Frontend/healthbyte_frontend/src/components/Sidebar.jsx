import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-green-600 p-4 flex flex-col gap-4 mt-3">
      
      <Link to="/dashboard" className="bg-white py-2 rounded text-center font-semibold">
        All Products
      </Link>

      <Link to="/dashboard/add" className="bg-white py-2 rounded text-center font-semibold">
        ADD Product
      </Link>

       <Link to="/dashboard/edit" className="bg-white py-2 rounded text-center font-semibold">
        Edit Product
      </Link> 

    </div>
  );
}