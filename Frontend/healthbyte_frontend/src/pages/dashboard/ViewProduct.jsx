import { useLocation, useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function ViewProduct() {
  const { state } = useLocation();
  const { id } = useParams();
  const navigate = useNavigate();

  if (!state) {
    return <h1>No product data found for ID: {id}</h1>;
  }

  const handleDelete = async () => {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this product?"
      );

      if (!confirmDelete) return;

      await axios.delete(
        `http://localhost:5000/api/products/${state.product_id}`
      );

      alert("Product deleted successfully ✅");

      navigate("/dashboard");

    } catch (err) {
      console.error(err);
      alert("Failed to delete product ❌");
    }
  };

  return (
    <div className="p-6 flex gap-10">

      {/* LEFT IMAGE */}
      <div className="border-2 border-green-600 rounded-2xl p-6 w-80 flex flex-col items-center">
        <img src={state.image_url} className="w-60" />

        <div className="flex gap-4 mt-6">

          <button className="bg-green-600 text-white px-5 py-1 rounded-full">
            Edit
          </button>

          <button
            onClick={handleDelete}
            className="bg-red-500 text-white px-5 py-1 rounded-full"
          >
            Delete
          </button>

        </div>
      </div>

      {/* RIGHT DETAILS */}
      <div className="flex-1">

        <h1 className="text-4xl font-bold">{state.product_name}</h1>

        <div className="mt-4 space-y-1">
          <p><b>Brand:</b> {state.product_brand}</p>
          <p><b>Net qty:</b> {state.net_quantity}</p>
          <p><b>Barcode:</b> {state.barcode}</p>
          <p><b>Product id:</b> {state.product_id}</p>
          <p><b>Health score:</b> {state.health_score}</p>
          <p><b>Price:</b> ₹{state.price}</p>

          <p>
            <b>Image URL:</b>{" "}
            <a
              href={"https://ik.imagekit.io/exsg6lvmx" + state.image_url}
              target="_blank"
              className="text-blue-600 underline"
            >
              {state.image_url}
            </a>
          </p>
        </div>

        {/* INGREDIENTS */}
        <div className="mt-6">
          <h2 className="text-green-700 font-bold text-lg">
            Ingredients Used
          </h2>
          <ul className="list-disc ml-6">
            {state.ingredients.map((ing, i) => (
              <li key={i}>{ing}</li>
            ))}
          </ul>
        </div>

        {/* NUTRITION */}
        <div className="mt-6">
          <h2 className="text-green-700 font-bold text-lg">
            Nutrition Facts
          </h2>

          <table className="mt-2 border border-green-600 text-sm">
            <thead>
              <tr className="bg-green-100">
                <th className="border px-3">Nutrient</th>
                <th className="border px-3">Value</th>
                <th className="border px-3">Unit</th>
              </tr>
            </thead>

            <tbody>
              {Object.entries(state.nutrition_values).map(([key, val]) => (
                <tr key={key}>
                  <td className="border px-3">{key}</td>
                  <td className="border px-3">{val.value}</td>
                  <td className="border px-3">{val.unit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* DIETARY INFO */}
        <div className="mt-6">
          <h2 className="text-green-700 font-bold text-lg">
            Dietary Info
          </h2>
          <div className="flex gap-2 flex-wrap">
            {state.dietary_info.map((d, i) => (
              <span
                key={i}
                className="bg-green-200 px-3 py-1 rounded-full text-sm"
              >
                {d}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}