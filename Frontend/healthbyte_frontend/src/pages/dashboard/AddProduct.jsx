import { useState } from "react";
import axios from "axios";

export default function AddProduct() {
  const [form, setForm] = useState({
    product_id: "",
    product_name: "",
    product_brand: "",
    category: { type: "packaged", product_type: "" },
    ingredients: [""],
    nutrition_values: {
      energy: { value: "", unit: "kcal" },
      protein: { value: "", unit: "g" },
      carbohydrates: { value: "", unit: "g" },
      fat: { value: "", unit: "g" },
      sugar: { value: "", unit: "g" },
    },
    price: "",
    barcode: "",
    net_quantity: "",
    dietary_info: "",
    tags: [""],
    health_score: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [toast, setToast] = useState(null);

  // 🔥 Toast
  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // 🔥 Validation
const validateForm = () => {
  if (!String(form.product_id || "").trim()) {
    showToast("Product ID is required ❌", "error");
    return false;
  }

  if (!String(form.product_name || "").trim()) {
    showToast("Product Name is required ❌", "error");
    return false;
  }

  if (!String(form.product_brand || "").trim()) {
    showToast("Product Brand is required ❌", "error");
    return false;
  }

  if (!form.price) {
    showToast("Price is required ❌", "error");
    return false;
  }

  if (!String(form.barcode || "").trim()) {
    showToast("Barcode is required ❌", "error");
    return false;
  }

  if (!String(form.net_quantity || "").trim()) {
    showToast("Net Quantity is required ❌", "error");
    return false;
  }

  if (!image) {
    showToast("Product image is required ❌", "error");
    return false;
  }

  return true;
};

const resetForm = () => {
  setForm({
    product_id: "",
    product_name: "",
    product_brand: "",
    category: { type: "packaged", product_type: "" },
    ingredients: [""],
    nutrition_values: {
      energy: { value: "", unit: "kcal" },
      protein: { value: "", unit: "g" },
      carbohydrates: { value: "", unit: "g" },
      fat: { value: "", unit: "g" },
      sugar: { value: "", unit: "g" },
    },
    price: "",
    barcode: "",
    net_quantity: "",
    dietary_info: "",
    tags: [""],
    health_score: "",
  });

  setImage(null);
  setPreview(null);
};

  // 🔥 Auto Generate ID
const generateProductId = () => {
  const id = Math.floor(1000 + Math.random() * 9000);
  setForm((prev) => ({
    ...prev,
    product_id: String(id),
  }));
};

  // 🔥 Handlers
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleNestedChange = (e, parent) => {
    setForm({
      ...form,
      [parent]: {
        ...form[parent],
        [e.target.name]: e.target.value,
      },
    });
  };

  const handleNutritionChange = (e, key) => {
    setForm({
      ...form,
      nutrition_values: {
        ...form.nutrition_values,
        [key]: {
          ...form.nutrition_values[key],
          value: e.target.value,
        },
      },
    });
  };

  const handleArrayChange = (i, value, field) => {
    const updated = [...form[field]];
    updated[i] = value;
    setForm({ ...form, [field]: updated });
  };

  const addField = (field) => {
    setForm({ ...form, [field]: [...form[field], ""] });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // 🔥 Submit
  const handleSubmit = async (e) => {
  e.preventDefault();

  const isValid = validateForm();
  if (!isValid) return;

  try {
    const data = new FormData();

    Object.keys(form).forEach((key) => {
      if (
        ["category", "ingredients", "nutrition_values", "tags"].includes(key)
      ) {
        data.append(key, JSON.stringify(form[key]));
      } else {
        data.append(key, form[key]);
      }
    });

    data.append(
      "dietary_info",
      JSON.stringify(form.dietary_info.split(","))
    );

    if (image) data.append("image", image);

    await axios.post("http://localhost:5000/api/products/add", data);

    showToast("Product added successfully ✅", "success");

    resetForm(); // 🔥 CLEAN RESET AFTER SUCCESS

  } catch (err) {
    console.error(err);
    showToast(
      err.response?.data?.message || "Failed to add product ❌",
      "error"
    );
  }
};

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center relative">

      {/* 🔥 TOAST */}
      {toast && (
        <div
          className={`fixed top-5 right-5 px-4 py-3 rounded-lg text-white shadow-lg ${
            toast.type === "success" ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {toast.message}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-4xl bg-white p-8 rounded-2xl shadow-lg space-y-6"
      >
        <h1 className="text-3xl font-bold">Add Product</h1>

        {/* PRODUCT ID + AUTO GENERATE */}
        <div className="flex gap-2 items-center">
          <input
            name="product_id"
            value={form.product_id}
            placeholder="Product ID"
            onChange={handleChange}
            className="input w-full"
          />
          <button
            type="button"
            onClick={generateProductId}
            className="bg-blue-500 text-white px-3 py-2 rounded-lg"
          >
            Auto Generate
          </button>
        </div>

        <input
          name="product_name"
          placeholder="Product Name"
          onChange={handleChange}
          className="input"
        />

        <input
          name="product_brand"
          placeholder="Brand"
          onChange={handleChange}
          className="input"
        />

        <div className="grid grid-cols-2 gap-4">
          <select
            name="type"
            onChange={(e) => handleNestedChange(e, "category")}
            className="input"
          >
            <option value="packaged">Packaged</option>
            <option value="fresh">Fresh</option>
          </select>

          <input
            name="product_type"
            placeholder="Product Type"
            onChange={(e) => handleNestedChange(e, "category")}
            className="input"
          />
        </div>

        {/* INGREDIENTS */}
        <div>
          <h2>Ingredients</h2>
          {form.ingredients.map((ing, i) => (
            <input
              key={i}
              value={ing}
              onChange={(e) =>
                handleArrayChange(i, e.target.value, "ingredients")
              }
              className="input mb-2"
            />
          ))}
          <button type="button" onClick={() => addField("ingredients")}>
            + Add Ingredient
          </button>
        </div>

        {/* NUTRITION */}
        <div className="grid grid-cols-2 gap-4">
          {Object.keys(form.nutrition_values).map((key) => (
            <input
              key={key}
              placeholder={key}
              onChange={(e) => handleNutritionChange(e, key)}
              className="input"
            />
          ))}
        </div>

        <input
          name="price"
          placeholder="Price"
          onChange={handleChange}
          className="input"
        />

        <input
          name="barcode"
          placeholder="Barcode"
          onChange={handleChange}
          className="input"
        />

        <input
          name="net_quantity"
          placeholder="Net Quantity"
          onChange={handleChange}
          className="input"
        />

        <input
          name="dietary_info"
          placeholder="Dietary Info (comma separated)"
          onChange={handleChange}
          className="input"
        />

        {/* TAGS */}
        {form.tags.map((tag, i) => (
          <input
            key={i}
            value={tag}
            onChange={(e) => handleArrayChange(i, e.target.value, "tags")}
            className="input mb-2"
          />
        ))}
        <button type="button" onClick={() => addField("tags")}>
          + Add Tag
        </button>

        {/* IMAGE */}
        <input type="file" onChange={handleImage} />
        {preview && (
          <img
            src={preview}
            className="w-32 h-32 object-cover rounded-lg mt-2"
          />
        )}

        <button className="w-full bg-black text-white py-3 rounded-xl">
          Submit Product
        </button>
      </form>

      <style>{`
        .input {
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 10px;
          outline: none;
          width: 100%;
        }
      `}</style>
    </div>
  );
}