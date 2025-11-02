import React from "react";
import { Link } from "react-router-dom";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export default function Navbar() {
    return (
        <nav style={{
            display: "flex", justifyContent: "space-between",
            alignItems: "center", padding: "1rem 2rem",
            background: "#fff", color: "#000"
        }}>
            <Link to="/" style={{ textDecoration: "none", color: "#000", fontSize: "1.5rem" }}>
            ShopEase
            </Link>
            <div>
                <Link to="/products" style={{ marginRight: "20px", color: "#000", textDecoration: "none" }}>
                Products
                </Link>
                <Link to="/cart" style={{ color: "#000" }}>
                <ShoppingCartIcon />
                </Link>
            </div>
        </nav>
    );
}