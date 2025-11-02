import React, { useState, useMemo } from "react";
import ProductCard from "../components/ProductCard";
import productsData from "../data/products";

export default function Products() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(() => ["All", ...Array.from(new Set(productsData.map(p => p.category)))], []);

  const filtered = productsData.filter(p => {
    const matchQuery = p.name.toLowerCase().includes(query.toLowerCase());
    const matchCategory = category === "All" ? true : p.category === category;
    return matchQuery && matchCategory;
  });

  return (
    <div style={{ padding: "2rem" }}>
      <h2 style={{ textAlign: "center" }}>All Products</h2>

      <div style={{ display: "flex", gap: 12, marginTop: 16, marginBottom: 12, justifyContent: "center", flexWrap: "wrap" }}>
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products..." style={{ padding: 8, width: 300, borderRadius: 6, border: "1px solid #ddd" }} />
        <select value={category} onChange={e => setCategory(e.target.value)} style={{ padding: 8, borderRadius: 6 }}>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: 20,
        marginTop: 20
      }}>
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
// import React from "react";
// import ProductCard from "../components/ProductCard";
// import products from "../data/products";

// export default function Products() {
//   console.log("Products import", products);
//   return (
//     <div style={{ padding: "2rem" }}>
//       <h2 style={{ textAlign: "center" }}>All Products</h2>
//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
//           gap: "1.5rem",
//           marginTop: "2rem"
//         }}
//       >
//         {products.map((p) => (
//           <ProductCard key={p.id} product={p} />
//         ))}
//       </div>
//     </div>
//   );
// }