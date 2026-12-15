import { useEffect } from "react";
import { useDispatch } from "react-redux";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AppRoutes from "./routes/AppRoutes";
import { ToastContainer } from "react-toastify";
import { fetchProducts } from "./features/productSlice";
import { fetchCategories } from "./features/categorySlice";
import { fetchCart } from "./features/cartSlice";
import { fetchWishlist } from "./features/wishlistSlice";
import { useSelector } from "react-redux";
import { getActiveUserKey } from "./services/identity";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
  const dispatch = useDispatch();
  const userEmail = useSelector((state) => state.auth?.user?.email) || localStorage.getItem("userEmail") || "";
  const activeUserKey = getActiveUserKey(userEmail);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchCart(activeUserKey));
    dispatch(fetchWishlist(activeUserKey));
  }, [dispatch, activeUserKey]);

  return (
    <div className="app-wrapper">
      <Navbar />

      <main className="main-content-area">
        <AppRoutes />
      </main>

      <Footer />

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="colored"
      />
    </div>
  );
}

export default App;
