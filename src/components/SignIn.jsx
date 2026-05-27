import React from "react";
import { useNavigate, Link } from "react-router-dom";

const SignIn = () => {

  const navigate = useNavigate();

  const login = () => {
    localStorage.setItem("login", true);
    navigate("/");
  };

  return (
    <div className="container mt-5 text-center">

      <h1>Sign In</h1>
        <button className="btn btn-primary" onClick={login}>
        Login
      </button>

      <p className="mt-3">
        Don't have account ?
        <Link to="/signup"> Sign Up</Link>
      </p>

    </div>
  );
};

export default SignIn;