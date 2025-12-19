import React, { useState } from "react";
import { Link } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      alert("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    alert("Account created successfully!");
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
        <h2 style={styles.title}>Join Diecast Toys 🏎️</h2>
        <p style={styles.subtitle}>
          Create an account to collect your favorite models
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />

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

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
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
            Sign Up
          </button>
        </form>

        <p style={styles.footer}>
          Already have an account?{" "}
          <Link to="/signin" style={styles.link}>
            Sign In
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
    maxWidth: "440px",
    padding: "35px",
    borderRadius: "22px",
    backgroundColor: "#ffffff",
    boxShadow: "0 18px 35px rgba(0,0,0,0.3)",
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
    padding: "14px",
    marginBottom: "18px",
    borderRadius: "30px",
    border: "1px solid #ccc",
    fontSize: "1rem",
    outline: "none",
  },

  button: {
    width: "100%",
    padding: "14px",
    backgroundColor: "#facc15", // product page yellow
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
    marginTop: "22px",
  },

  link: {
    color: "#facc15",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default Signup;
