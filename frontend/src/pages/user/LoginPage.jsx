import { useState } from "react"
import { loginUserAPI } from "../../services/authServices";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  const handleLogin = async() => {
    try {
      const res = await loginUserAPI(email,password);
      if(res.data.success){
        alert("Login Successful");
        const { token, user } = res.data.data;
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

        if (user?.role === 'admin') {
          navigate('/admin/dashboard');
        } else {
          navigate('/home');
        }
      } else {
        alert("Login failed! Please try again.");
      }
    } catch (error) {
      console.log("Login Error: ", error);
      console.log(error.message);
    }
  }
  return (
    <div className="auth-container">
      <div className='auth-card'>

        <div className="brand">
          <h1>MINI UMS</h1>
        </div>

        <div className="login-header">
          <h1>Login Page</h1>
        </div>

        <form onSubmit={(e) => {
          e.preventDefault();
          handleLogin();
        }}>

        <div className="form-group">
            <label>Email address</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <div className="password-label">
              <label>Password</label>
              <a href="/forgot-password">Forgot password?</a>
            </div>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-button">
            Sign in
          </button>

        </form>

        <div className="register-link">
          <p>
            Don't have an account?
            <a href="/register"> Sign up</a>
          </p>
        </div>

      </div>
    </div>
  )
}

export default LoginPage
