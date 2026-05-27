import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("login");
    navigate("/signin");
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-4">

      <Link className="navbar-brand" to="/">
        Product App
      </Link>

      <div>

        <Link className="btn btn-light me-2" to="/">
          Home
        </Link>

        <Link className="btn btn-warning me-2" to="/products">
          Products
        </Link>

        <Link className="btn btn-success me-2" to="/addproduct">
          Add Product
        </Link>

        <button className="btn btn-danger" onClick={logout}>
          Logout
        </button>

      </div>
    </nav>
  );
};

export default Navbar;
