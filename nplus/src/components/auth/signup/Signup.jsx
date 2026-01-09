import { useState } from "react";
import "./Signup.css";

export default function Signup() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const signup = async () => {
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (!form.agree) {
      alert("Accept terms");
      return;
    }

    try {
      const res = await fetch(
        "http://localhost/nplus/backend/auth/signup.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            firstName: form.firstName,
            lastName: form.lastName,
            email: form.email,
            password: form.password,
          }),
        }
      );

      const data = await res.json();

      if (data.status === true) {
        // ✅ SAVE USER DATA
        localStorage.setItem(
          "user",
          JSON.stringify({
            user_id: data.user_id,
            first_name: data.first_name,
            last_name: data.last_name,
          })
        );

        window.location.href = "/dashboard";
      } else {
        alert(data.error);
      }
    } catch (err) {
      alert("Server error");
    }
  };

  return (
    <div className="auth-page">
      <div className="signup-card">
        <h2>Create your account</h2>

        <input name="firstName" placeholder="First Name" onChange={handleChange} />
        <input name="lastName" placeholder="Last Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} />
        <input type="password" name="confirmPassword" placeholder="Confirm Password" onChange={handleChange} />

        <label>
          <input type="checkbox" name="agree" onChange={handleChange} /> Accept terms
        </label>

        <button onClick={signup}>Create Account</button>

        <p>
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
}
