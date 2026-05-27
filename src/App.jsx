import React from "react";
import Navbar from "./components/Navbar";
import ProductForm from "./components/ProductForm";
import { Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import ProductList from "./components/ProductList";
import SignUp from "./components/SignUp";
import SignIn from "./components/SignIn";
import PrivateRoute from "./components/PrivateRoute";

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>

        <Route
          path="/"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />

        <Route
          path="/products"
          element={
            <PrivateRoute>
              <ProductList />
            </PrivateRoute>
          }
        />

        <Route
          path="/addproduct"
          element={
            <PrivateRoute>
              <ProductForm />
            </PrivateRoute>
          }
        />

        <Route path="/signup" element={<SignUp />} />

        <Route path="/signin" element={<SignIn />} />

      </Routes>
    </>
  );
};

export default App;