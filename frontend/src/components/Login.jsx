import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
// 1. Import the message component from Ant Design
import { message } from "antd";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", { email, password });
      
      // Save user to storage
      localStorage.setItem("user", JSON.stringify(res.data));
      
      // 2. Use the beautiful Ant Design notification instead of alert()
      message.success(`Welcome back, ${res.data.name}!`);
      
      // Small delay so the user sees the message before redirecting
      setTimeout(() => {
        window.location.href = "/"; 
      }, 1000);

    } catch (err) {
      console.error(err);
      // 3. Use Ant Design error message
      message.error(err.response?.data || "Invalid Email or Password");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
      <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">🔑 Login</h2>
      <form onSubmit={handleLogin} className="space-y-4">
        <div>
            <label className="block text-gray-600 mb-1">Email</label>
            <input 
                type="email" 
                placeholder="Email" 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
                required 
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
            />
        </div>
        <div>
            <label className="block text-gray-600 mb-1">Password</label>
            <input 
                type="password" 
                placeholder="Password" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                required 
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
            />
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition">
            Login
        </button>
      </form>
      <p className="mt-4 text-center text-gray-600">
        Don't have an account? <Link to="/register" className="text-blue-500 font-bold hover:underline">Register</Link>
      </p>
    </div>
  );
};

export default Login;