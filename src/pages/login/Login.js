import { useState } from "react";
import "./Login.css";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const visiblePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-xl-6">
          <div className="login-container">
            <h1 className="mb-3">Login into your account</h1>
            <span>Enter your email address and password to login</span>
            <div className="login-form">
              <div className="input-group">
                <i className="fa-regular fa-envelope"></i>
                <input type="email" placeholder="Email Address" />
              </div>

              <div className="input-group">
                <i className="fa-solid fa-lock"></i>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                />
                <span onClick={visiblePassword}>
                  {showPassword ? (
                    <i className="fa-regular fa-eye-slash"></i>
                  ) : (
                    <i className="fa-regular fa-eye"></i>
                  )}
                </span>
              </div>

              <a href="#" className="forgot-password">
                Forgot password?
              </a>
              <div className="login-btn">
                <button className="btn">Login</button>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-6">
          <div className="image-container">
            <img src="/images/dashboard.jpg" alt="dashboard image" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
