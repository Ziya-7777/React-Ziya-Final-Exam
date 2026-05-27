import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "../features/products/productSlice";

const ProductForm = () => {
const dispatch = useDispatch();
const [product, setProduct] = useState({
    title: "",
    price: "",
    category: "",
    image: "",
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !product.title ||
      !product.price ||
      !product.category ||
      !product.image
    ) {
      alert("Fill all fields");
      return;
    }
  dispatch(addProduct(product));
    alert("Product Added");
  };

  return (
    <div className="container mt-5">
      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-3"
          type="text"
          name="title"
          placeholder="Title"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          type="number"
          name="price"
          placeholder="Price"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          type="text"
          name="category"
          placeholder="Category"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          type="text"
          name="image"
          placeholder="Image URL"
          onChange={handleChange}
        />

        <button className="btn btn-primary">
          Add Product
        </button>

      </form>
    </div>
  );
};

export default ProductForm;