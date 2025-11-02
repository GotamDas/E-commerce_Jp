import React from "react";

export default function Sidebar() {
    const categories = [
        "Traditional Wear",
        "Western Wear",
        "Swim & Beachwear",
        "Winter & Seasonal Wear",
        "Beauty & Grooming",
        "Jewellery",
        "Personal care Appliance",
        "International Brands",
        "Foot Wear",
        "Watches",
        "Accessories",
    ];
    return (
        <div style={{
            width: "250px",
            background: "#fff",
            padding: "1rem",
            boxShadow: "2px 0 5px rgba(0,0,0,0.05)",
            height: "calc(100vh - 7px)",
            overflowY: "auto"
        }}>
            <h3 style={{ marginBottom: "1rem" }}>Categories</h3>
            {categories.map((item, i) => (
                <p key={i} style={{
                    padding: "8px 0",
                    borderBottom: "1px solid #f2f2f2",
                    cursor: "pointer"
                }}>
                    {item}
                </p>
            ))}
        </div>
    );
}