import { useState } from "react";
import "./Signin.css";
import { Link, useNavigate } from "react-router-dom";


export default function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  function CheckAuth() {
    const [data, setData]= useState("");
    const useEmail = data.find((item) => item.email === email);
    const userPassword = data.find((item) => item.password === password);

    if (!useEmail) {
      alert("user with this email not exist");
      setError(true);
    } else if (useEmail && !userPassword) {
      alert("invalid passowrd");
    } else if (useEmail && userPassword) {
      localStorage.setItem("chemitoken", "jwtoken");
      navigate("/home");
    }
  }  
  return (
    <main>
      <img src="./Path.png" alt="Movie icon" />
      <div className="loginDiv">
        <h1>Login</h1>
        <input
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
        />
        {error && <p> error</p>}
        <input
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <button onClick={CheckAuth} className="submitButton">
          Login to your account
        </button>
        <div>
          <span>Don’t have an account?</span>
          <Link className="link" to="/signup">
            Sign Up
          </Link>
        </div>
      </div>
    </main>
  );
}