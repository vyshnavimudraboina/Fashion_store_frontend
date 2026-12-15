import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

function ProtectedRoute({ children, adminOnly = false }) {
  const location = useLocation();
  const { isLoggedIn, user } = useSelector((state) => state.auth || {});

  const loggedIn = isLoggedIn ?? localStorage.getItem("isLoggedIn") === "true";
  const userRole = user?.role || localStorage.getItem("userRole") || "user";

  if (!loggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (adminOnly && userRole !== "admin") {
    alert("Access Denied: Only Admins have permission to add, edit, or manage products.");
    return <Navigate to="/products" replace />;
  }

  return children;
}

export default ProtectedRoute;
