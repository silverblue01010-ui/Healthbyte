import { Link } from "react-router-dom";
import { useState } from "react";
import InputField from "../components/InputField";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // prevents page reload

    console.log(formData); // 🔥 send this to backend

    // Example:
    // axios.post("/api/login", formData)
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-100 p-8 rounded-2xl border-2 border-green-600 w-100 
shadow-[0_10px_25px_rgba(0,0,0,0.3),0_5px_10px_rgba(0,0,0,0.1)]"
    >
      <h2 className="bg-green-600 text-white text-center py-2 rounded-full mb-6 font-semibold">
        LOGIN
      </h2>

      <div className="space-y-4">
        <InputField
          placeholder="Email / Username"
          name="email"
          onChange={handleChange}
        />
        <InputField
          placeholder="Password"
          type="password"
          name="password"
          onChange={handleChange}
        />
      </div>

      <button
        type="submit"
        className="mt-6 w-full bg-green-600 text-white py-2 rounded-full 
                   transition-all duration-200  cursor-pointer
                   hover:bg-green-700 hover:scale-105 
                   active:scale-95 active:bg-green-800"
      >
        Submit
      </button>

      <p className="text-center mt-6">
        No account?{" "}
        <Link to="/signup" className="text-green-600 font-semibold">
          Sign-up
        </Link>
      </p>
    </form>
  );
}