import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import InputField from "../components/InputField";
import axios from "axios";

export default function Signup() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { username, email, phone, password, confirmPassword } = formData;

    if (!username || !email || !phone || !password || !confirmPassword) {
      alert("All fields are required");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      alert("Invalid email");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      alert("Invalid phone number");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/register",
        { username, email, phone, password }
      );

      console.log(res.data);
      alert("Signup successful ✅");

      setFormData({
        username: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
      });

      setTimeout(() => {
        navigate("/");
      }, 1500);

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.msg || "Signup failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-100 p-8 rounded-2xl border-2 border-green-600 w-100 shadow-[0_10px_25px_rgba(0,0,0,0.3),0_5px_10px_rgba(0,0,0,0.1)]">

      <h2 className="bg-green-600 text-white text-center py-2 rounded-full mb-6 font-semibold">
        Sign Up
      </h2>

      <div className="space-y-4">
        <InputField name="username" placeholder="Enter Username" onChange={handleChange} />
        <InputField name="email" placeholder="Enter your email" onChange={handleChange} />
        <InputField name="phone" placeholder="Enter mobile number" onChange={handleChange} />
        <InputField name="password" type="password" placeholder="Create Password" onChange={handleChange} />
        <InputField name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} />
      </div>

      <button type="submit" className="mt-6 w-full bg-green-600 text-white py-2 rounded-full hover:bg-green-700">
        Submit
      </button>

      <p className="text-center mt-6">
        Already have account?{" "}
        <Link to="/" className="text-green-600 font-semibold">
          Login
        </Link>
      </p>

    </form>
  );
}