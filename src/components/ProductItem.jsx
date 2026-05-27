import React from "react";
import { useDispatch } from "react-redux";
import { deleteProduct } from "../features/products/productSlice";

const ProductItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="card p-3 h-100">
    <img src={item.imageurl} height="150" alt="" />
    <h4>{item.title}</h4>
    <h5>$ {item.price}</h5>
    <p>{item.category}</p>
  <button
        className="btn btn-danger"
        onClick={() => dispatch(deleteProduct(item.id))}
      >
        Delete
      </button>

    </div>
  );
};

export default ProductItem;