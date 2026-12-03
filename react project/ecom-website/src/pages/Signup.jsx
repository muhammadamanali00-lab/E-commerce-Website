
import Swal from "sweetalert2";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

 
const handleSignup = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const { data, error } = await supabase.auth.signUp({
      email: form.email.trim(),
      password: form.password,
      options: {
        data: {
          full_name: form.name.trim()
        }
      }
    });

    if (error) throw error;

    if (data.session) {
      await Swal.fire({
        title: "Account Created!",
        text: "Welcome to Urban Step. Your account is ready!",
        icon: "success",
        confirmButtonText: "LET'S SHOP",
        confirmButtonColor: "#ed3038",
        background: "#191919",
        color: "#ffffff"
      });

      navigate("/");
    } else {
      await Swal.fire({
        title: "Almost There!",
        text: "Please check your email and verify your account.",
        icon: "success",
        confirmButtonText: "GOT IT",
        confirmButtonColor: "#ed3038",
        background: "#191919",
        color: "#ffffff"
      });
    }

  } catch (error) {
    Swal.fire({
      title: "Signup Failed!",
      text: error.message,
      icon: "error",
      confirmButtonColor: "#ed3038",
      background: "#191919",
      color: "#ffffff"
    });
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="auth-page">
      <div className="auth-card">
        <span className="auth-brand">URBAN STEP</span>

        <h1>CREATE ACCOUNT.</h1>
        <p>Join Urban Step and find your perfect style.</p>

        <form onSubmit={handleSignup}>
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Create a password (minimum 6 characters)"
            value={form.password}
            onChange={handleChange}
            minLength={6}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
          </button>
        </form>

        <div className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
}
