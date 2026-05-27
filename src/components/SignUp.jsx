import React from "react";
import { Link } from "react-router-dom";

const SignUp = () => {
  return (
    <div className="container mt-5 text-center">
      <h1>Sign Up</h1>
      <input
        className="form-control mb-3"
        type="text"
        placeholder="Name"
      />

      <input
        className="form-control mb-3"
        type="email"
        placeholder="Email"
      />

      <input
        className="form-control mb-3"
        type="password"
        placeholder="Password"
      />

      <button className="btn btn-success">
        Register
      </button>

      <p className="mt-3">
        Already have account ?
        <Link to="/signin"> Sign In</Link>
      </p>

    </div>
  );
};

export default SignUp;