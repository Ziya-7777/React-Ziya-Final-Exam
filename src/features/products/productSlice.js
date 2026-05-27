import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import instance from "../../api/instance";

export const getProducts = createAsyncThunk(
  "products/getProducts",
  async () => {
    const res = await instance.get("/products");
    return res.data;
  }
);

export const addProduct = createAsyncThunk(
  "products/addProduct",
  async (product) => {
    const res = await instance.post("/products", product);
    return res.data;
  }
);

export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async (id) => {
    await instance.delete(`/products/${id}`);
    return id;
  }
);

const productSlice = createSlice({
  name: "product",

  initialState: {
    products: [],
  },

  extraReducers: (builder) => {

    builder.addCase(getProducts.fulfilled, (state, action) => {
      state.products = action.payload;
    });

    builder.addCase(addProduct.fulfilled, (state, action) => {
      state.products.push(action.payload);
    });

    builder.addCase(deleteProduct.fulfilled, (state, action) => {
      state.products = state.products.filter(
        (item) => item.id !== action.payload
      );
    });
  },
});

export default productSlice.reducer;