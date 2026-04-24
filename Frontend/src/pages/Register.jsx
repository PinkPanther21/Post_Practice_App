import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/api/auth/register", form);
      console.log(res.data);
      alert("Registered successfully");
       navigate("/login");
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
  placeholder="username"
  onChange={(e) => setForm({ ...form, username: e.target.value })}
/>
      <input
        placeholder="email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        placeholder="password"
        type="password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button>Register</button>
    </form>
  );
}