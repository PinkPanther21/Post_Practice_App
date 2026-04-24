import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/api/auth/login", form);
      alert("Login successful");
      localStorage.setItem("token", res.data.accessToken);
      navigate("/");
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  return (
    <div className="h-screen bg-linear-to-br from-red-100 via-rose-200 to-pink-100 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-2xl rounded-3xl p-8 w-85 h-80 flex flex-col justify-around gap-4"
      >
        <div>
        <h1 className="text-2xl font-bold text-center text-gray-800">Welcome Back</h1>
        <p className="text-center text-gray-500 text-sm">Login to your account</p>
        </div>
        <div className="flex flex-col gap-5 w-full h-1/2 justify-center items-center">
        <input
          type="email"
          placeholder="Email"
          className="w-[88%] h-10 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-300"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-[88%] h-10 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-300"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button
          type="submit"
          className="w-[88%] h-10 bg-red-500 text-white py-2 rounded-xl hover:bg-red-600 transition font-medium shadow-md"
        >
          Login
        </button>
       </div>
        <p className="text-sm text-center text-gray-500">
          Don't have an account?
          <span
            onClick={() => navigate("/register")}
            className="text-red-500 cursor-pointer ml-1 hover:underline"
          >
            Register
          </span>
        </p>
      </form>
    </div>
  );
}