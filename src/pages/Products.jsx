import React, { useState, useEffect } from "react";

function Products() {
  const products = [
    { id: 1, name: "Diecast Formula 1 Car", price: 1599, desc: "Mini F1 racing car for collectors.", img: "https://m.media-amazon.com/images/I/416SuXxSUQL._SY300_SX300_QL70_FMwebp_.jpg" },
    { id: 2, name: "Diecast Race Car", price: 1099, desc: "Racing car model with colorful decals.", img: "https://tse2.mm.bing.net/th/id/OIP.SjxWHt0PqUvuywCPD97z4wHaHS?pid=Api&P=0&h=180" },
    { id: 3, name: "Diecast Bike", price: 899, desc: "Classic taxi model with yellow paint and roof sign.", img: "https://rukminim2.flixcart.com/image/312/312/xif0q/vehicle-pull-along/l/j/s/royal-350-motorcycle-toy-pull-back-action-freewheels-collectable-original-imahhkz82v3esssa.jpeg?q=70" },
    { id: 4, name: "Diecast Sports Car", price: 999, desc: "Miniature sports car with detailed design.", img: "https://m.media-amazon.com/images/I/51uPxAy7w4L._AC_UL480_FMwebp_QL65_.jpg" },
    { id: 5, name: "Diecast Police Car", price: 899, desc: "Miniature police car with realistic decals.", img: "https://m.media-amazon.com/images/I/510F9WVC90L._AC_UL480_FMwebp_QL65_.jpg" },
    { id: 6, name: "Diecast Vintage Car", price: 1499, desc: "Classic car model for collectors.", img: "https://m.media-amazon.com/images/I/61cM0seGnSL._AC_UL480_FMwebp_QL65_.jpg" },
    { id: 7, name: "Diecast Plane", price: 1299, desc: "Miniature airplane with intricate details.", img: "https://m.media-amazon.com/images/I/61RrvG6n14L._AC_UL480_FMwebp_QL65_.jpg" },
    { id: 8, name: "Diecast Bus", price: 899, desc: "Miniature bus with detailed seating.", img: "https://m.media-amazon.com/images/I/91Eqj9meUGL._AC_UL480_FMwebp_QL65_.jpg" },
    { id: 9, name: "Diecast Monster Truck", price: 1299, desc: "Fun monster truck toy with big wheels.", img: "https://m.media-amazon.com/images/I/61NG0ehpIrL._AC_UL480_FMwebp_QL65_.jpg" },
    { id: 10, name: "Diecast Tow Truck", price: 1199, desc: "Mini tow truck with movable hook.", img: "https://m.media-amazon.com/images/I/81j8+LB2gcL._AC_UL480_FMwebp_QL65_.jpg" },
  ];

  // Initialize cart from localStorage
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    try {
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });
  const [paymentStatus, setPaymentStatus] = useState("");

  // Update localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart([...cart, product]);
    setPaymentStatus(""); // clear previous payment message
  };

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  const handlePayment = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    setPaymentStatus(`Payment of ₹${totalPrice} successful! Thank you for your purchase.`);
    setCart([]);
  };

  const styles = {
    container: { minHeight: "100vh", background: "linear-gradient(135deg, #667eea, #764ba2)", color: "#fff", padding: "60px 20px", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" },
    productList: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "25px", marginTop: "40px" },
    productCard: { backgroundColor: "#fff", color: "#333", padding: "20px", borderRadius: "15px", textAlign: "center", boxShadow: "0 10px 25px rgba(0,0,0,0.15)", transition: "transform 0.3s, box-shadow 0.3s", cursor: "pointer" },
    productCardHover: { transform: "translateY(-5px)", boxShadow: "0 15px 30px rgba(0,0,0,0.25)" },
    productImage: { width: "180px", height: "150px", objectFit: "contain", marginBottom: "15px" },
    productTitle: { fontSize: "20px", fontWeight: "bold", marginBottom: "8px" },
    price: { fontSize: "18px", fontWeight: "bold", marginBottom: "8px", color: "#facc15" },
    desc: { fontSize: "14px", color: "#555", marginBottom: "15px" },
    button: { padding: "10px 22px", backgroundColor: "#facc15", color: "#000", border: "none", borderRadius: "30px", fontWeight: "bold", cursor: "pointer", transition: "0.3s" },
    cartSummary: { marginTop: "50px", backgroundColor: "#fff", padding: "20px", borderRadius: "15px", boxShadow: "0 10px 25px rgba(0,0,0,0.15)", color: "#333" },
    paymentStatus: { color: "green", marginTop: "10px", fontWeight: "bold" },
  };

  return (
    <div style={styles.container}>
      <h1 style={{ textAlign: "center", marginBottom: "40px" }}>Diecast Toys Collection</h1>

      <div style={styles.productList}>
        {products.map((item) => (
          <div
            key={item.id}
            style={styles.productCard}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, styles.productCardHover)}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, styles.productCard)}
          >
            <img src={item.img} alt={item.name} style={styles.productImage} />
            <h3 style={styles.productTitle}>{item.name}</h3>
            <p style={styles.price}>₹{item.price}</p>
            <p style={styles.desc}>{item.desc}</p>
            <button
              style={styles.button}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#eab308")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#facc15")}
              onClick={() => addToCart(item)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div style={styles.cartSummary}>
        <h2>Cart Summary</h2>
        <p>Total Items: {cart.length}</p>
        <p>Total Price: ₹{totalPrice}</p>
        <button
          style={styles.button}
          onClick={handlePayment}
          disabled={cart.length === 0}
        >
          Pay Now
        </button>
        {paymentStatus && <p style={styles.paymentStatus}>{paymentStatus}</p>}
      </div>
    </div>
  );
}

export default Products;
