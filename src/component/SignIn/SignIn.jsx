import React from "react";
import "./SingIn.css";

function SignIn({ setToggle }) {
  return (
    <>
      <div className="form">
        <h1>Welcome back</h1>
        <p>Sign in to your account</p>
        <form action="#">
          <div className="form_data">
            <label htmlFor="Email">Email</label>
            <input type="email" id="Email" placeholder="Jhone@Gmail.com" />
          </div>
          <div className="form_data">
            <label htmlFor="Password">Password</label>
            <input type="password" placeholder="Password" />
          </div>
          <button className="signUpBtn">Sign In</button>
          <p>
            Don't have an account?{" "}
            <button className="SignBtn" onClick={() => setToggle(false)}>
              Sign Up
            </button>
          </p>
        </form>
      </div>
    </>
  );
}

export default SignIn;
