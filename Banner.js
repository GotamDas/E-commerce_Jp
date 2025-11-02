import React from "react";
import chairImage from "../assets/chair.jpeg";

export default function Banner() {
    return (
        <div style={{
            background: "#e2f7f3",
            borderRadius: "12px",
            padding: "2rem",
            marginBottom: "2rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
        }}>
            {/* --- Left Side Text --- */}
            <div style={{ maxWidth: "60%" }}>
            <h2 style={{ fontWeight: "600", color: "#222", marginBottom: "0.5rem" }}>Biggest Offer Revealed</h2>
            <h1 style={{ fontSize: "1.8rem", fontWeight: "700", color: "#111", marginBottom: "1rem", lineHeight: "1.4",}}>
                MORE DEALS INSIDE - UP TO 50% OFF
            </h1>
            <button style={{
                background: "#222",
                color: "#fff",
                padding: "10px 20px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                fontSize: "1rem",
                transition: "all 0.3s ease",
            }}
                onMouseEnter={(e) => (e.target.style.background = "#333")}
                onMouseLeave={(e) => (e.target.style.background = "#222")}
            >
                 Wishlist Now →
            </button>
        </div>
            {/* --- Right Side Image --- */}
            <img src={chairImage}
            alt="Offer" 
            style={{
                width: "200px",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                marginTop: "1rem",
            }}
        />
        </div>
    );
}