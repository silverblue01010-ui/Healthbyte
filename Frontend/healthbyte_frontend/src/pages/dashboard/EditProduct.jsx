import { useState } from "react";
import { products } from "../../assets/data";

// 🔥 TEMP DATA (later replace with API)
const dummyProducts = [
  {
    product_id: "PROD_BALAJI_PEAS",
    product_name: "Masala Peas",
    product_brand: "Balaji",
    net_quantity: "100 g",
    barcode: "890123456789",
    health_score: 5.2,
    ingredients: ["Green Peas", "Salt"],
    nutrition_values: {
      energy: { value: 130, unit: "kcal" },
      protein: { value: 5, unit: "g" },
    },
    dietary_info: ["Vegan"],
    image_url: "https://ik.imagekit.io/exsg6lvmx/balaji_masala_peanuts.png",
  },
];

export default function EditProduct() {
  const [productId, setProductId] = useState("");
  const [form, setForm] = useState(null);

  // 🔍 FETCH PRODUCT
  const handleFetch = () => {
    const found = products.find(
      (p) => p.product_id === productId
    );

    if (!found) {
      alert("Product not found");
      return;
    }

    setForm(found);
  };

  // ✏️ HANDLE CHANGE
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔹 ARRAY (ingredients)
  const handleArrayChange = (i, value) => {
    const updated = [...form.ingredients];
    updated[i] = value;
    setForm({ ...form, ingredients: updated });
  };

  const addIngredient = () => {
    setForm({ ...form, ingredients: [...form.ingredients, ""] });
  };

  // 🔹 NUTRITION
  const handleNutritionChange = (key, field, value) => {
    setForm({
      ...form,
      nutrition_values: {
        ...form.nutrition_values,
        [key]: {
          ...form.nutrition_values[key],
          [field]: value,
        },
      },
    });
  };

  // ✅ UPDATE
  const handleUpdate = () => {
    console.log("Updated Data:", form);
    alert("Product Updated (check console)");
  };

  // 🔄 CLEAR
  const handleClear = () => {
    setForm(null);
    setProductId("");
  };

  return (
    <div className="flex flex-col gap-5">

      <h1 className="text-2xl font-bold">Edit Product</h1>

      {/* SEARCH FIELD */}
      <div className="flex gap-2">
        <input
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          placeholder="Enter Product ID"
          className="p-2 border"
        />
        <button
          onClick={handleFetch}
          className="bg-green-600 text-white px-4"
        >
          Fetch
        </button>
      </div>

      {/* FORM */}
      {form && (
        <div className="flex flex-col gap-4">

          <input
            name="product_name"
            value={form.product_name}
            onChange={handleChange}
            className="p-2 border"
          />

          <input
            name="product_brand"
            value={form.product_brand}
            onChange={handleChange}
            className="p-2 border"
          />

          <input
            name="net_quantity"
            value={form.net_quantity}
            onChange={handleChange}
            className="p-2 border"
          />

          <input
            name="barcode"
            value={form.barcode}
            onChange={handleChange}
            className="p-2 border"
          />

          <input
            name="health_score"
            value={form.health_score}
            onChange={handleChange}
            className="p-2 border"
          />

          {/* INGREDIENTS */}
          <div>
            <h3>Ingredients</h3>
            {form.ingredients.map((ing, i) => (
              <input
                key={i}
                value={ing}
                onChange={(e) =>
                  handleArrayChange(i, e.target.value)
                }
                className="p-2 border block mb-1"
              />
            ))}
            <button onClick={addIngredient}>+ Add</button>
          </div>

          {/* NUTRITION */}
          <div>
            <h3>Nutrition</h3>
            {Object.entries(form.nutrition_values).map(([key, val]) => (
              <div key={key} className="flex gap-2">
                <input
                  value={val.value}
                  onChange={(e) =>
                    handleNutritionChange(key, "value", e.target.value)
                  }
                  className="p-2 border"
                />
                <input
                  value={val.unit}
                  onChange={(e) =>
                    handleNutritionChange(key, "unit", e.target.value)
                  }
                  className="p-2 border"
                />
              </div>
            ))}
          </div>

          {/* BUTTONS */}
          <div className="flex gap-4 mt-4">
            <button
              onClick={handleUpdate}
              className="bg-green-600 text-white px-6 py-2 rounded"
            >
              Update
            </button>

            <button
              onClick={handleClear}
              className="bg-gray-400 text-white px-6 py-2 rounded"
            >
              Clear
            </button>
          </div>

        </div>
      )}
    </div>
  );
}