
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import Swal from "sweetalert2";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password
      });

      if (error) throw error;

      await Swal.fire({
        title: "Welcome Back!",
        text: "You have successfully logged in to Urban Step.",
        icon: "success",
        background: "#191919",
        color: "#ffffff",
        confirmButtonColor: "#ed3038",
        confirmButtonText: "LET'S SHOP",
        allowOutsideClick: false
      });

      navigate("/");

    } catch (error) {
      await Swal.fire({
        title: "Login Failed!",
        text: error.message,
        icon: "error",
        background: "#191919",
        color: "#ffffff",
        confirmButtonColor: "#ed3038",
        confirmButtonText: "TRY AGAIN"
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <span className="auth-brand">URBAN STEP</span>

        <h1>WELCOME BACK.</h1>

        <p>Login to continue your shopping experience.</p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="forgot-link">
            <Link to="/forgot-password">
              Forgot Password?
            </Link>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "LOGGING IN..." : "LOGIN"}
          </button>

        </form>

        <div className="auth-footer">
          Don't have an account?
          <Link to="/signup">Sign up</Link>
        </div>

      </div>
    </div>
  );
}
