import React from "react";
import { Link } from "react-router-dom";

function Home() {
  const styles = {
    container: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea, #764ba2)",
      color: "#fff",
      padding: "80px 20px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      textAlign: "center",
    },
    heroTitle: {
      fontSize: "48px",
      fontWeight: "bold",
      marginBottom: "20px",
    },
    heroSubtitle: {
      fontSize: "20px",
      maxWidth: "700px",
      margin: "0 auto 40px",
      lineHeight: "1.6",
      color: "#e5e7eb",
    },
    button: {
      padding: "14px 34px",
      backgroundColor: "#facc15",
      color: "#000",
      border: "none",
      borderRadius: "30px",
      fontSize: "16px",
      fontWeight: "bold",
      cursor: "pointer",
      textDecoration: "none",
      transition: "0.3s",
      display: "inline-block",
      marginBottom: "60px",
    },
    sectionTitle: {
      fontSize: "32px",
      marginBottom: "30px",
    },
    features: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "25px",
      maxWidth: "1000px",
      margin: "0 auto",
    },
    featureCard: {
      backgroundColor: "#fff",
      color: "#333",
      padding: "25px",
      borderRadius: "15px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    },
    featureTitle: {
      fontSize: "20px",
      fontWeight: "bold",
      marginBottom: "10px",
    },
    featureDesc: {
      fontSize: "14px",
      color: "#555",
    },
  };

  return (
    <div style={styles.container}>
      {/* HERO SECTION */}
      <h1 style={styles.heroTitle}>Diecast Toys Store 🏎️</h1>
      <p style={styles.heroSubtitle}>
        Discover premium diecast cars, bikes, buses, planes, and trucks.
        Perfect for collectors, kids, and toy enthusiasts.
      </p>

      <Link
        to="/products"
        style={styles.button}
        onMouseEnter={(e) => (e.target.style.backgroundColor = "#eab308")}
        onMouseLeave={(e) => (e.target.style.backgroundColor = "#facc15")}
      >
        Explore Collection
      </Link>

      {/* FEATURES SECTION */}
      <h2 style={styles.sectionTitle}>Why Choose Our Toys?</h2>

      <div style={styles.features}>
        <div style={styles.featureCard}>
          <h3 style={styles.featureTitle}>🚗 Premium Quality</h3>
          <p style={styles.featureDesc}>
            High-quality metal diecast models with realistic detailing.
          </p>
        </div>

        <div style={styles.featureCard}>
          <h3 style={styles.featureTitle}>🎁 Collector Friendly</h3>
          <p style={styles.featureDesc}>
            Perfect scale models ideal for display and collections.
          </p>
        </div>

        <div style={styles.featureCard}>
          <h3 style={styles.featureTitle}>💰 Affordable Prices</h3>
          <p style={styles.featureDesc}>
            Best prices in India with great value for money.
          </p>
        </div>

        <div style={styles.featureCard}>
          <h3 style={styles.featureTitle}>⚡ Easy Shopping</h3>
          <p style={styles.featureDesc}>
            Simple add-to-cart and quick checkout experience.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
