import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import InputField from "../components/InputField";
import axios from "axios";

export default function Login() {

  const navigate = useNavigate();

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { email, password } = formData;

    if (!email || !password) {
      alert("All fields required");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/login",
        { email, password }
      );

      // ✅ Store token
      localStorage.setItem("token", res.data.token);

      // ✅ Store user info
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Login successful ✅");

      // 🔥 Role-based redirect
      if (res.data.user.role === "user") {
        navigate("/userdashboard");
      }else if(res.data.user.role=="admin"){
        navigate("/dashboard")
      } 
      else {
        navigate("/"); // block non-user
      }
      console.log("Sending:", formData);

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.msg );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-100 p-8 rounded-2xl border-2 border-green-600 w-100 shadow-[0_10px_25px_rgba(0,0,0,0.3),0_5px_10px_rgba(0,0,0,0.1)]">

      <h2 className="bg-green-600 text-white text-center py-2 rounded-full mb-6 font-semibold">
        LOGIN
      </h2>

      <div className="space-y-4">
        <InputField name="email" placeholder="Email" onChange={handleChange} />
        <InputField name="password" type="password" placeholder="Password" onChange={handleChange} />
      </div>

      <button type="submit" className="mt-6 w-full bg-green-600 text-white py-2 rounded-full hover:bg-green-700">
        Submit
      </button>

      <p className="text-center mt-6">
        No account? <Link to="/signup" className="text-green-600 font-semibold">Sign-up</Link>
      </p>

    </form>
  );
}