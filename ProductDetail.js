import React, { useState } from "react";
import { useParams } from "react-router-dom";
import products from "../data/products";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const [qty, setQty] = useState(1);

  if (!product) return <div style={{ padding: 20 }}>Product not found</div>;

  const addToCart = () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    for (let i=0;i<qty;i++) cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
  };

  return (
    <div style={{ padding: 20, display: "flex", gap: 20 }}>
      <img src={product.image} alt={product.name} width="400" style={{objectFit: "cover", borderRadius: 8}} />
      <div>
        <h2>{product.name}</h2>
        <p style={{color: "#666"}}>{product.description || "No description provided."}</p>
        <h3>Rs {product.price}</h3>

        <div style={{display:"flex", gap:8, alignItems:"center", marginTop:12}}>
          <label>Qty:</label>
          <input type="number" value={qty} min={1} onChange={e=>setQty(Number(e.target.value))} style={{width:60, padding:6}}/>
        </div>

        <button onClick={addToCart} style={{marginTop:12, background:"#ff6600", color:"#fff", padding:"8px 16px", border:"none", borderRadius:6}}>Add to Cart</button>
      </div>
    </div>
  );
}
// import React from "react";
// import { useParams } from "react-router-dom";
// import products from "../data/products";

// export default function ProductDetail() {
//     const { id } = useParams();
//     const product = products.find(p => p.id === parseInt(id));

//     return (
//         <div style={{ padding: "2rem", display: "flex", gap: "2rem" }}>
//             <img src={product.image} alt={product.name} width="400" />
//             <div>
//                 <h2>{product.name}</h2>
//                 <p>{product.description}</p>
//                 <h3>Rs. {product.price}</h3>
//                 <button
//                 style={{
//                     background: "#222",
//                     color: "#fff",
//                     border: "none",
//                     padding: "10px 20px",
//                     cursor: "pointer",
//                     borderRadius: "6px"
//                 }}
//                 onClick={() => {
//                     let cart = JSON.parse(localStorage.getItem("cart")) || [];
//                     cart.push(product);
//                     localStorage.setItem("cart", JSON.stringify(cart));
//                     alert("Added to cart!");
//                 }}>
//                     Add to Cart
//                 </button>
//             </div>
//         </div>
//     );
// }