import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../features/products/productSlice";
import ProductItem from "./ProductItem";

const ProductList = () => {
const dispatch = useDispatch();
const { products } = useSelector((state) => state.product);
const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(getProducts());
  }, []);

  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-5">

      <input
        className="form-control mb-4"
        type="text"
        placeholder="Search Product"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="row">

        {filteredProducts.map((item) => (
          <div className="col-md-3 mb-4" key={item.id}>
            <ProductItem item={item} />
          </div>
        ))}

      </div>
    </div>
  );
};

export default ProductList;