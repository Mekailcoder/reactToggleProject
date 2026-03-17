import React from "react";
import "./SignUp.css";

function SignUp({ setToggle }) {
  return (
    <>
      <div className="form">
        <h1>Create account</h1>
        <p>Join us today</p>
        <form action="#">
          <div className="form_data">
            <label htmlFor="Full_Name">Full Name</label>
            <input type="text" id="Full_Name" placeholder="Jhone Doe" />
          </div>
          <div className="form_data">
            <label htmlFor="Email">Email</label>
            <input type="email" id="Email" placeholder="Jhone@Gmail.com" />
          </div>
          <div className="form_data">
            <label htmlFor="Password">Password</label>
            <input type="password" placeholder="Password" />
          </div>
          <button className="signUpBtn">Sign Up</button>
          <p>
            Already have an account?{" "}
            <button className="SignBtn" onClick={() => setToggle(true)}>
              Sign In
            </button>
          </p>
        </form>
      </div>
    </>
  );
}

export default SignUp;
