import React, { useState } from "react";
import axios from "axios";
import { Card } from "../components/Card";
import { useNavigate } from "react-router-dom";

export const Login = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
   const navigate=useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:3000/auth/login",
        {
          email: formData.username, 
          password: formData.password,
          
        },
      
   
      );

      console.log("Login Success:", response.data);

    
      localStorage.setItem("token", response.data.token);

    
      navigate("/Task");

    } catch (err) {
      console.error("Login Error:", err);

      setError(
        err.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  return (
    <div>
      <Card>
        <h1 className="text-white text-2xl">Login</h1>

        <form onSubmit={handleSubmit}>
          <input
            name="username"
            type="text"
            value={formData?.username}
            onChange={onChange}
            placeholder="Email"
            className="w-full h-10 mt-5 mb-5 p-2 border border-gray-300 rounded"
          />

          <input
            type="password"
            name="password"
            value={formData?.password}
            onChange={onChange}
            placeholder="Password"
            className="w-full h-10 mt-5 mb-5 p-2 border border-gray-300 rounded"
          />

          {error && (
            <p className="text-red-500 text-sm mb-2">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-10 mt-5 mb-5 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
          <button
             onClick={()=>navigate('/signup')}
            className="w-full h-10 mt-5 mb-5 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
          >
            SignUp
          </button>
      </Card>
    </div>
  );
};
