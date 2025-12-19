import React from "react";
import { Link, useLocation } from "react-router-dom";

function Header() {
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Cart", path: "/cart" },
    { name: "Signup", path: "/signup" },
    { name: "Signin", path: "/signin" },
  ];

  return (
    <header style={styles.header}>
      {/* Logo & Brand */}
      <div style={styles.logoContainer}>
        <img
          src="https://th.bing.com/th/id/OIP.NEO1jv5uRDuo_6ZKU3P3ZAHaHK?w=186&h=180&c=7&r=0&o=5&cb=ucfimg2&dpr=1.3&pid=1.7&ucfimg=1"
          alt="DieCast Hub Logo"
          style={styles.logo}
        />
        <span style={styles.brandName}>DieCast Hub</span>
      </div>

      {/* Navigation */}
      <nav style={styles.nav}>
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            style={{
              ...styles.navLink,
              ...(location.pathname === link.path ? styles.activeLink : {}),
            }}
          >
            {link.name}
          </Link>
        ))}
      </nav>
    </header>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 45px",
    background: "linear-gradient(90deg, #1e3a8a, #2563eb)",
    boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },

  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  logo: {
    width: "46px",
    height: "46px",
    borderRadius: "50%",
    border: "2px solid #facc15",
    backgroundColor: "#fff",
    padding: "4px",
  },

  brandName: {
    fontSize: "1.8rem",
    fontWeight: "bold",
    background: "linear-gradient(90deg, #facc15, #fde047)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    letterSpacing: "1px",
  },

  nav: {
    display: "flex",
    gap: "20px",
  },

  navLink: {
    color: "#fff",
    textDecoration: "none",
    fontWeight: "500",
    padding: "9px 18px",
    borderRadius: "25px",
    transition: "all 0.3s ease",
  },

  activeLink: {
    backgroundColor: "#facc15",
    color: "#000",
    fontWeight: "600",
    boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
  },
};

export default Header;
