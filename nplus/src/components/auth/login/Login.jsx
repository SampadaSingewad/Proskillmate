import { useState } from "react";
import "./Login.css";

export default function Login() {
  const [mode, setMode] = useState("otp");
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
    otp: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    if (!form.email) {
      alert("Email required");
      return;
    }

    if (loading) return;
    setLoading(true);

    try {
      /* PASSWORD LOGIN */
      if (mode === "password") {
        const res = await fetch(
          "http://localhost/nplus/backend/auth/login_password.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
          }
        );

        const data = await res.json();

        if (data.status === true) {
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
        return;
      }

      /* OTP LOGIN */
      if (!otpSent) {
        const res = await fetch(
          "http://localhost/nplus/backend/auth/send_otp.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: form.email }),
          }
        );

        const data = await res.json();
        if (data.status) setOtpSent(true);
        else alert(data.error);
      } else {
        const res = await fetch(
          "http://localhost/nplus/backend/auth/verify_otp.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: form.email, otp: form.otp }),
          }
        );

        const data = await res.json();

        if (data.status) {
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
      }
    } catch {
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="login-card">
        <h2>Login</h2>

        <input name="email" placeholder="Email" onChange={handleChange} />

        {mode === "password" && (
          <input name="password" type="password" placeholder="Password" onChange={handleChange} />
        )}

        {mode === "otp" && otpSent && (
          <input name="otp" placeholder="OTP" onChange={handleChange} />
        )}

        <button onClick={submit}>
          {mode === "otp" ? (otpSent ? "Verify OTP" : "Send OTP") : "Login"}
        </button>
      </div>
    </div>
  );
}
