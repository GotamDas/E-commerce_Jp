import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  if (!product) return null;
  const discount = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;

  return (
    <div style={{
      border: "1px solid #e8e8e8",
      borderRadius: 12,
      padding: 12,
      textAlign: "center",
      backgroundColor: "#fff",
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      width: "100%",
      maxWidth: 320,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between"
    }}>
      <div style={{ position: "relative" }}>
        {discount > 0 && (
          <div style={{
            position: "absolute",
            left: 8, top: 8,
            background: "#ff6b00", color: "#fff",
            padding: "6px 8px", borderRadius: 6, fontSize: 12
          }}>{discount}% OFF</div>
        )}
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            height: 200,
            objectFit: "cover",
            borderRadius: 8,
            marginBottom: 12
          }}
        />
      </div>

      <div>
        <h3 style={{ margin: "6px 0", fontSize: 16 }}>{product.name}</h3>
        <div style={{ marginBottom: 10 }}>
          <span style={{ color: "#ff6600", fontWeight: 700, marginRight: 8 }}>Rs {product.price}</span>
          {product.oldPrice && <span style={{ textDecoration: "line-through", color: "#999" }}>Rs {product.oldPrice}</span>}
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={() => {
              let cart = JSON.parse(localStorage.getItem("cart")) || [];
              cart.push(product);
              localStorage.setItem("cart", JSON.stringify(cart));
              alert("✅ Added to cart!");
            }}
            style={{
              background: "#ff6600", color: "#fff", border: "none",
              padding: "8px 12px", borderRadius: 6, cursor: "pointer", flex: 1
            }}
          >Add to Cart</button>

          <Link to={`/product/${product.id}`} style={{
            padding: "8px 12px", borderRadius: 6, border: "1px solid #ddd",
            display: "inline-block", textDecoration: "none", color: "#333", alignSelf: "center"
          }}>View</Link>
        </div>
      </div>
    </div>
  );
}
// import React from "react";
// import { Link } from "react-router-dom";

// export default function ProductCard({ product }) {
//   if (!product) return null;
//   const discount = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0; 
//   return (
//     <div
//       style={{
//         border: "1px solid #e8e8e8",
//         borderRadius: "12",
//         padding: "12",
//         textAlign: "center",
//         backgroundColor: "#fff",
//         boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
//         width: "100%",
//         maxWidth: 320,
//         display: "flex",
//         flexDirection: "column",
//         justifyContent: "space-between"
//         // transition: "transform 0.3s ease, box-shadow 0.3s ease",
//       }}>
//       onMouseEnter={(e) => {
//         e.currentTarget.style.transform = "scale(1.05)";
//         e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
//       }}
//       onMouseLeave={(e) => {
//         e.currentTarget.style.transform = "scale(1)";
//         e.currentTarget.style.boxShadow = "0 2px 6px rgba(0,0,0,0.1)";
//       }}
//     >
//       <img
//         src={product.image}
//         alt={product.name}
//         style={{ 
//           width: "100%",
//           height: "200px",
//           objectFit: "cover", 
//           borderRadius: "8px",
//           marginBottom: "10px",
//          }}
//       />
//       <h3 style={{ margin: "10px 0", fontSize: "1.1rem", color: "#333" }}>
//         {product.name}
//         </h3>
//       <p style={{ color: "#ff6600", fontWeight: "bold", marginBottom: "1rem" }}>
//         Price: Rs. {product.price}
//       </p>
//       <button
//         style={{
//           backgroundColor: "#ff6600",
//           color: "white",
//           padding: "8px 16px",
//           border: "none",
//           borderRadius: "6px",
//           cursor: "pointer",
//           transition: "background 0.3s ease",
//         }}
//         onMouseEnter={(e) => (e.target.style.background = "#e65c00")}
//         onMouseLeave={(e) => (e.target.style.background = "#ff6600")}
//         onClick={() => {
//           let cart = JSON.parse(localStorage.getItem("cart")) || [];
//           cart.push(product);
//           localStorage.setItem("cart", JSON.stringify(cart));
//           alert("✅ Added to cart!");
//         }}
//       >
//         Add to Cart
//       </button>
//     </div>
//   );
// }