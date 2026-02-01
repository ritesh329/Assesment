import React, { useState } from "react";
import axios from "axios";
import { Card } from "../components/Card";
import { useNavigate } from "react-router-dom";

export const SignUp = () => {
  const [formData, setFormData] = useState({
    Name: "",
    username: "",
    password: "",
    confirmpassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
   const navigate=useNavigate()
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // 🔒 Frontend validation
    if (!formData.Name || !formData.username || !formData.password) {
      setError("All fields are required");
      return;
    }

    if (formData.password !== formData.confirmpassword) {
      setError("Password and Confirm Password do not match");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:3000/auth/signup",
        {
          name: formData.Name,
          email: formData.username, // backend expects email
          password: formData.password,
        }
      );

      console.log("Signup Success:", response.data);

      setSuccess("Account created successfully. Please login.");
        navigate("/");
      // Optional: reset form
      setFormData({
        Name: "",
        username: "",
        password: "",
        confirmpassword: "",
      });
    } catch (err) {
      console.error("Signup Error:", err);

      setError(
        err.response?.data?.message ||
          "Signup failed. Please try again."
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
        <h1 className="text-white text-2xl">Sign Up</h1>

        <form onSubmit={handleSubmit}>
          <input
            name="Name"
            type="text"
            value={formData.Name}
            onChange={onChange}
            placeholder="Name"
            className="w-full h-10 mt-5 mb-5 p-2 border border-gray-300 rounded"
          />

          <input
            name="username"
            type="text"
            value={formData.username}
            onChange={onChange}
            placeholder="Email"
            className="w-full h-10 mt-5 mb-5 p-2 border border-gray-300 rounded"
          />

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={onChange}
            placeholder="Password"
            className="w-full h-10 mt-5 mb-5 p-2 border border-gray-300 rounded"
          />

          <input
            type="password"
            name="confirmpassword"
            value={formData.confirmpassword}
            onChange={onChange}
            placeholder="Confirm Password"
            className="w-full h-10 mt-5 mb-5 p-2 border border-gray-300 rounded"
          />

          {error && (
            <p className="text-red-500 text-sm mb-2">{error}</p>
          )}

          {success && (
            <p className="text-green-500 text-sm mb-2">{success}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-10 mt-5 mb-5 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>
      </Card>
    </div>
  );
};
