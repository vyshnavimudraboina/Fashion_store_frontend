import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { updateProduct } from "../features/productSlice";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const allProducts = useSelector((state) => state.products?.items || []);

  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    image: "",
    description: "",
    price: "",
    category: "",
    type: "",
    rating: "",
    stock: "",
    color: "",
    size: ""
  });

  useEffect(() => {
    const selectedProduct = allProducts.find(
      (product) => String(product.id) === String(id)
    );

    if (selectedProduct) {
      setFormData({
        ...selectedProduct,
        price: selectedProduct.price ?? "",
        rating: selectedProduct.rating ?? "",
        stock: selectedProduct.stock ?? ""
      });
    } else if (allProducts.length > 0) {
      toast.error("Product Not Found!");
      navigate("/products");
    }
  }, [id, allProducts, navigate]);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await dispatch(updateProduct({ id, productData: formData })).unwrap();
      toast.success("Product Updated Successfully!");
      navigate("/products");
    } catch (error) {
      toast.error(typeof error === "string" ? error : "Could not update product. Check backend connection.");
    }
  }

  return (
    <div className="form-container">
      <h2>Edit Product</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="brand"
          placeholder="Brand"
          value={formData.brand}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="type"
          placeholder="Product Type"
          value={formData.type}
          onChange={handleChange}
        />

        <input
          type="number"
          name="rating"
          placeholder="Rating"
          value={formData.rating}
          onChange={handleChange}
        />

        <input
          type="number"
          name="stock"
          placeholder="Stock"
          value={formData.stock}
          onChange={handleChange}
        />

        <input
          type="text"
          name="color"
          placeholder="Color"
          value={formData.color}
          onChange={handleChange}
        />

        <input
          type="text"
          name="size"
          placeholder="Size"
          value={formData.size}
          onChange={handleChange}
        />

        <button type="submit" className="submit-btn">
          Update Product
        </button>
      </form>
    </div>
  );
}

export default EditProduct;
