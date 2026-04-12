import { useState } from "react";

export default function AddProduct() {
  const [form, setForm] = useState({
    product_name: "",
    product_brand: "",
    category: {
      type: "packaged",
      product_type: "",
    },
    ingredients: [""],
    nutrition_values: {
      energy: "",
      protein: "",
      carbohydrates: "",
      fat: "",
      sugar: "",
    },
    price: "",
    net_quantity: "",
    dietary_info: [],
    tags: [""],
    image_url: "",
  });

  // 🔹 handle simple input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔹 nested object (category / nutrition)
  const handleNestedChange = (e, parent) => {
    setForm({
      ...form,
      [parent]: {
        ...form[parent],
        [e.target.name]: e.target.value,
      },
    });
  };

  // 🔹 array input (ingredients, tags)
  const handleArrayChange = (index, value, field) => {
    const updated = [...form[field]];
    updated[index] = value;

    setForm({ ...form, [field]: updated });
  };

  const addField = (field) => {
    setForm({ ...form, [field]: [...form[field], ""] });
  };

  const removeField = (index, field) => {
    const updated = form[field].filter((_, i) => i !== index);
    setForm({ ...form, [field]: updated });
  };

  // 🔹 submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const finalData = {
      ...form,
      dietary_info: form.dietary_info.split(","),
    };

    console.log(finalData);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">

      <h1 className="text-2xl font-bold">Add Product</h1>

      {/* BASIC */}
      <input
        type="text"
        name="product_name"
        placeholder="Product Name"
        onChange={handleChange}
        className="p-2 border"
      />

      <input
        type="text"
        name="product_brand"
        placeholder="Brand"
        onChange={handleChange}
        className="p-2 border"
      />

      {/* CATEGORY */}
      <select
        name="type"
        onChange={(e) => handleNestedChange(e, "category")}
        className="p-2 border"
      >
        <option value="packaged">Packaged</option>
        <option value="fresh">Fresh</option>
      </select>

      <input
        type="text"
        name="product_type"
        placeholder="Product Type"
        onChange={(e) => handleNestedChange(e, "category")}
        className="p-2 border"
      />

      {/* INGREDIENTS (ARRAY) */}
      <div>
        <h3>Ingredients</h3>
        {form.ingredients.map((ing, i) => (
          <div key={i} className="flex gap-2">
            <input
              value={ing}
              onChange={(e) =>
                handleArrayChange(i, e.target.value, "ingredients")
              }
              className="p-2 border"
            />
            <button type="button" onClick={() => removeField(i, "ingredients")}>
              ❌
            </button>
          </div>
        ))}
        <button type="button" onClick={() => addField("ingredients")}>
          + Add Ingredient
        </button>
      </div>

      {/* NUTRITION */}
      <div>
        <h3>Nutrition</h3>
        {Object.keys(form.nutrition_values).map((key) => (
          <input
            key={key}
            name={key}
            placeholder={key}
            onChange={(e) => handleNestedChange(e, "nutrition_values")}
            className="p-2 border"
          />
        ))}
      </div>

      {/* TAGS */}
      <div>
        <h3>Tags</h3>
        {form.tags.map((tag, i) => (
          <input
            key={i}
            value={tag}
            onChange={(e) =>
              handleArrayChange(i, e.target.value, "tags")
            }
            className="p-2 border"
          />
        ))}
        <button type="button" onClick={() => addField("tags")}>
          + Add Tag
        </button>
      </div>

      {/* DIETARY */}
      <input
        type="text"
        name="dietary_info"
        placeholder="Dietary Info (comma separated)"
        onChange={handleChange}
        className="p-2 border"
      />

      {/* OTHER */}
      <input
        type="text"
        name="price"
        placeholder="Price"
        onChange={handleChange}
        className="p-2 border"
      />

      <input
        type="text"
        name="net_quantity"
        placeholder="Net Quantity"
        onChange={handleChange}
        className="p-2 border"
      />

      <input
        type="text"
        name="image_url"
        placeholder="Image URL"
        onChange={handleChange}
        className="p-2 border"
      />

      <button className="bg-black text-white p-3 rounded">
        Submit
      </button>
    </form>
  );
}