import React, { useState } from "react";
import { Link } from "react-router-dom";

function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email && password) {
      alert("Login successful!");
    } else {
      alert("Please enter email and password");
    }
  };

  return (
    <div style={styles.container}>
      <div
        style={styles.card}
        onMouseEnter={(e) =>
          (e.currentTarget.style.transform = "translateY(-8px)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.transform = "translateY(0)")
        }
      >
        <h2 style={styles.title}>Welcome Back 🏎️</h2>
        <p style={styles.subtitle}>Sign in to continue shopping diecast toys</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />

          <button
            type="submit"
            style={styles.button}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#eab308")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#facc15")
            }
          >
            Sign In
          </button>
        </form>

        <p style={styles.footer}>
          Don’t have an account?{" "}
          <Link to="/signup" style={styles.link}>
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)", // same as Home & Products
    padding: "20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },

  card: {
    width: "100%",
    maxWidth: "420px",
    padding: "35px",
    borderRadius: "20px",
    backgroundColor: "#ffffff",
    boxShadow: "0 15px 30px rgba(0,0,0,0.3)",
    transition: "transform 0.3s ease",
  },

  title: {
    textAlign: "center",
    marginBottom: "10px",
    fontSize: "2rem",
  },

  subtitle: {
    textAlign: "center",
    marginBottom: "25px",
    color: "#555",
  },

  input: {
    width: "100%",
    padding: "13px",
    marginBottom: "18px",
    borderRadius: "30px",
    border: "1px solid #ccc",
    fontSize: "1rem",
    outline: "none",
  },

  button: {
    width: "100%",
    padding: "13px",
    backgroundColor: "#facc15", // Product page yellow
    color: "#000",
    border: "none",
    borderRadius: "30px",
    cursor: "pointer",
    fontSize: "1.05rem",
    fontWeight: "bold",
    transition: "background-color 0.3s ease",
  },

  footer: {
    textAlign: "center",
    marginTop: "20px",
  },

  link: {
    color: "#facc15",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default Signin;
