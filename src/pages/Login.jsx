import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { loginUser } from "../features/authSlice";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth || {});

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const resultAction = await dispatch(loginUser({ email, password }));

    if (loginUser.fulfilled.match(resultAction)) {
      const role = resultAction.payload.role;
      toast.success(
        role === "admin"
          ? "Welcome Admin! Login Successful."
          : "Welcome Customer! Login Successful."
      );

      const destination = location.state?.from?.pathname || "/products";
      const targetState = location.state?.from?.state;

      navigate(destination, {
        state: targetState,
        replace: true,
      });
    } else {
      toast.error(resultAction.payload || "Invalid Email or Password!");
    }
  }

  function handleFillAdmin() {
    setEmail("admin@fashion.com");
    setPassword("admin123");
  }

  function handleFillCustomer() {
    setEmail("user@fashion.com");
    setPassword("user123");
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-icon">✨</span>
          <h1>Welcome Back</h1>
          <p>
            Log in to access your orders, shopping cart, or manage products.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-input-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="e.g. user@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="auth-input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="submit-btn auth-btn" disabled={loading}>
            {loading ? "Logging in..." : "Log In"}
          </button>

          <div className="demo-roles-group">
            <button
              type="button"
              className="demo-account-btn admin-demo"
              onClick={handleFillAdmin}
            >
              👑 Fill Admin (admin@fashion.com)
            </button>

            <button
              type="button"
              className="demo-account-btn user-demo"
              onClick={handleFillCustomer}
            >
              👤 Fill Customer (user@fashion.com)
            </button>
          </div>
        </form>

        <div className="auth-footer-prompt">
          <p>
            Don't have an account?{" "}
            <Link to="/register" className="auth-link">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
