import React, { useState, useEffect } from "react";

function Cart() {
  // Load cart from localStorage
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    try {
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  // Persist cart in localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Increment quantity
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // Decrement quantity
  const decreaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 }
          : item
      )
    );
  };

  // Remove item from cart
  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Calculate total price
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0
  );

  // Styles
  const styles = {
    container: { padding: "40px", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" },
    cartItem: { display: "flex", alignItems: "center", marginBottom: "20px", borderBottom: "1px solid #ccc", paddingBottom: "15px" },
    img: { width: "120px", height: "80px", objectFit: "contain", marginRight: "20px" },
    name: { fontWeight: "bold", fontSize: "18px", marginBottom: "5px" },
    price: { marginBottom: "5px" },
    qtyBtn: { padding: "5px 10px", margin: "0 5px", cursor: "pointer" },
    removeBtn: { padding: "5px 10px", color: "red", cursor: "pointer", marginLeft: "10px" },
    total: { fontWeight: "bold", fontSize: "20px", marginTop: "30px" },
  };

  return (
    <div style={styles.container}>
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} style={styles.cartItem}>
              <img src={item.img} alt={item.name} style={styles.img} />
              <div>
                <div style={styles.name}>{item.name}</div>
                <div style={styles.price}>Price: ₹{item.price}</div>
                <div>
                  Quantity: 
                  <button style={styles.qtyBtn} onClick={() => decreaseQty(item.id)}>-</button>
                  {item.quantity || 1}
                  <button style={styles.qtyBtn} onClick={() => increaseQty(item.id)}>+</button>
                  <button style={styles.removeBtn} onClick={() => removeItem(item.id)}>Remove</button>
                </div>
              </div>
            </div>
          ))}

          <div style={styles.total}>Total: ₹{totalPrice}</div>
        </>
      )}
    </div>
  );
}

export default Cart;
