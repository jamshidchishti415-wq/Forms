import React, { useState } from "react";
function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  return (
    <>
      <div className="container">
        <div className="form-container">
          <div className="toggle-form">
            <button
              className={isLogin ? "active" : ""}
              onClick={() => {
                setIsLogin(true);
              }}
            >
              Login
            </button>
            <button
              className={isLogin ? "active" : ""}
              onClick={() => {
                setIsLogin(false);
              }}
            >
              signIn
            </button>
            {isLogin ? (
              <>
                <div className="form">
                  <h2>Login Form</h2>
                  <input type="email" placeholder="Email"></input>
                  <input type="password" placeholder="Enter password"></input>
                  <a href="#">Forgot password?</a>
                  <button>Login</button>
                  <p>
                    Not a Member?
                    <a
                      href="#"
                      onClick={() => {
                        setIsLogin(true);
                      }}
                    >
                      Sign Up
                    </a>
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="form">
                  <h2>Sign form</h2>
                  <input type="email" placeholder="Email" />
                  <input type="password" placeholder="Password" />
                  <input type="password" placeholder="Confirm Password" />
                  <button>Sign Up</button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
export default AuthForm;
