import React from "react";
import ProductCard from "./ProductCard";
import products from "../data/products";

export default function DealsSection() {
    return (
        <div>
        <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1rem"
        }}>
            <h2>Deals of the Day</h2>
            <span style={{ color: "red" }}>20 : 45 : 12 Left</span>
        </div>
        <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1.5rem",
        }}>
            {products.map((p) =>(
                <ProductCard key={p.id} product={p} />
        
            ))}
        </div>
        </div>
    )
}