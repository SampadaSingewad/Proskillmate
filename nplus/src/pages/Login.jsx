import { useState } from "react";
import "./Auth.css";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const login = async () => {
    if (!form.email || !form.password) {
      alert("Email & password required");
      return;
    }

    try {
      const res = await fetch(
        "http://localhost/nplus/backend/auth/login.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(form)
        }
      );

      const data = await res.json();

      if (data.success) {
        alert("Login successful 🎉");
        localStorage.setItem("userId", data.user_id);
        window.location.href = "/dashboard";
      } else {
        alert(data.error || "Invalid login");
      }

    } catch (err) {
      console.error(err);
      alert("Server error ❌");
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>

      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />

      <input
        name="password"
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
      />

      <button onClick={login}>Login</button>
    </div>
  );
}
