import React, { useState, useEffect } from "react";

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleRemove = (id) => {
    const updated = cart.filter(item => item.id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>My Cart</h2>
      {cart.length === 0 ? <p>Your cart is empty.</p> : (
        <>
          {cart.map(item => (
            <div key={item.id} style={{
              display: "flex", alignItems: "center",
              justifyContent: "space-between", margin: "1rem 0"
            }}>
              <img src={item.image} alt={item.name} width="80" />
              <p>{item.name}</p>
              <p>Rs {item.price}</p>
              <button onClick={() => handleRemove(item.id)}>Remove</button>
            </div>
          ))}
          <hr />
          <h3>Total: Rs {total}</h3>
          <button
            style={{
              background: "green", color: "#fff", border: "none",
              padding: "10px 20px", cursor: "pointer", borderRadius: "6px"
            }}
            onClick={() => {
              alert("Checkout successful!");
              localStorage.removeItem("cart");
              setCart([]);
            }}
          >
            Checkout
          </button>
        </>
      )}
    </div>
  );
}