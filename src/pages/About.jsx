import React from "react";

function About() {
  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.title}>About Diecast Toys Store 🏎️</h1>

        <p style={styles.text}>
          Welcome to <strong>Diecast Toys Store</strong>, your destination for
          premium diecast cars, bikes, trucks, buses, and planes. We bring
          high-quality miniature models designed for collectors and toy lovers.
        </p>

        <p style={styles.text}>
          Our platform is built to offer a smooth and enjoyable shopping
          experience with attractive designs, easy navigation, and fast
          checkout.
        </p>

        <div style={styles.cards}>
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>🛍 Why Choose Us?</h2>
            <ul style={styles.list}>
              <li>✔ Premium diecast toy collections</li>
              <li>✔ Realistic designs & durable build</li>
              <li>✔ Affordable prices in ₹</li>
              <li>✔ Easy add-to-cart & checkout</li>
            </ul>
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>⚙ Our Technology</h2>
            <ul style={styles.list}>
              <li>⚛️ React (Frontend)</li>
              <li>⚡ Vite (Fast Development)</li>
              <li>🎨 Modern UI Styling</li>
              <li>🛒 Cart & Checkout Logic</li>
              <li>🌐 MERN Ready Architecture</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    padding: "80px 20px",
    background: "linear-gradient(135deg, #667eea, #764ba2)", // ✅ SAME AS HOME
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#fff",
  },

  content: {
    width: "100%",
  },

  title: {
    fontSize: "3rem",
    textAlign: "center",
    marginBottom: "30px",
  },

  text: {
    maxWidth: "900px",
    margin: "0 auto 18px",
    textAlign: "center",
    fontSize: "1.1rem",
    lineHeight: "1.7",
    color: "#e5e7eb",
  },

  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "30px",
    marginTop: "60px",
    maxWidth: "1100px",
    marginLeft: "auto",
    marginRight: "auto",
  },

  card: {
    backgroundColor: "#ffffff",
    color: "#333",
    padding: "30px",
    borderRadius: "18px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
  },

  cardTitle: {
    color: "#facc15", // ✅ same yellow as Products
    marginBottom: "14px",
  },

  list: {
    marginTop: "10px",
    paddingLeft: "20px",
    lineHeight: "1.9",
    fontSize: "1.05rem",
  },
};

export default About;
