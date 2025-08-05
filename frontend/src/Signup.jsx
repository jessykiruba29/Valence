import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from 'axios';
import './signup.css';
import Preview from "./Preview";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profile, setProfile] = useState(""); // Now stores base64
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleSignup = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (!name || !email || !password) {
      setError("Name, email and password are required.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/auth/signup`,
        {
          name,
          email,
          password,
          profile: profile ,
        },
        { withCredentials: true }
      );
      console.log("✅ Signup response:", res.data);

      if (res.data.success) {
        navigate("/login");
      } else {
        setError(res.data.response);
      }
    } catch (err) {
      console.error("Signup error:", err);
      setError(err.response?.data?.message || "Something went wrong. Please try again later!");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg">
      <div className="signup">
        <h2 className="title">SIGNUP</h2>

        <Preview profile={profile} setProfile={setProfile} />

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
        />

        <button 
          className="login-btn" 
          onClick={handleSignup}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Creating Account..." : "SIGNUP"}
        </button>

        <Link className="lnk" to="/login">
          Already have an account? Go to login.
        </Link>

        {error && <div className="err-msg">{error}</div>}
      </div>
    </div>
  );
};

export default Signup;
/*import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from 'axios';
import './signup.css';
import Preview from "./Preview";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profile, setProfile] = useState(""); //image from Preview
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSignup = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

  // Minimum password length check
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (!name || !email || !password ||!profile) {
      setError("All fields are required.");
      return;
    }

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/auth/signup`,
        {
          name,
          email,
          password,
          profile:profile,
          
        },
        { withCredentials: true } // send cookie
      );
      if(res.data.response=="User created successfully"){
        navigate("/login");
      }
      else{
        setError(res.data.response);
      }
    } catch (err) {
      console.error("Signup error:", err);
      setError(err.response?.data?.message || "Something's wrong. Please try again later!");
    }
  };

  return (
    <div className="bg">
      <div className="signup">
        <h2 className="title">SIGNUP</h2>

        <Preview profile={profile} setProfile={setProfile} />

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
        />

        <button className="login-btn" onClick={handleSignup}>
          SIGNUP
        </button>

        <Link className="lnk" to="/login">
          Already have an account? Go to login.
        </Link>

        {error && <div className="err-msg">{error}</div>}
      </div>
    </div>
  );
};

export default Signup;*/
