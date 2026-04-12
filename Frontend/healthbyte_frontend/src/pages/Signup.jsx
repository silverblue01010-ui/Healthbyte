import { Link } from "react-router-dom";
import { useState } from "react";
import InputField from "../components/InputField";

export default function Signup() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    console.log(formData); // 🔥 send to backend
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-100 p-8 rounded-2xl border-2 border-green-600 w-100 
shadow-[0_10px_25px_rgba(0,0,0,0.3),0_5px_10px_rgba(0,0,0,0.1)]"
    >
      <h2 className="bg-green-600 text-white text-center py-2 rounded-full mb-6 font-semibold">
        Sign Up
      </h2>

      <div className="space-y-4">
        <InputField
          placeholder="Enter Username"
          name="username"
          onChange={handleChange}
        />
        <InputField
          placeholder="Enter your email"
          name="email"
          onChange={handleChange}
        />
        <InputField
          placeholder="Create Password"
          type="password"
          name="password"
          onChange={handleChange}
        />
        <InputField
          placeholder="Confirm Password"
          type="password"
          name="confirmPassword"
          onChange={handleChange}
        />
      </div>

      {/* 🔥 Button with click + hover effect */}
      <button
        type="submit"
        className="mt-6 w-full bg-green-600 text-white py-2 rounded-full 
                   transition-all duration-200 cursor-pointer
                   hover:bg-green-700 hover:scale-105 
                   active:scale-95 active:bg-green-800"
      >
        Submit
      </button>

      <p className="text-center mt-6">
        Already have account?{" "}
        <Link to="/" className="text-green-600 font-semibold hover:underline">
          Login
        </Link>
      </p>
    </form>
  );
}