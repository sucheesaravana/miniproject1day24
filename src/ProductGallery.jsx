import React, { useState } from "react";


const ProductCard = ({ product }) => (
  <div style={{ border: "1px solid #ccc", padding: "10px", borderRadius: "8px" }}>
    <h4>{product.name}</h4>
    <p>₹{product.price}</p>
    <p>{product.available ? "In Stock" : "Out of Stock"}</p>
  </div>
);

function ProductGallery() {

  const [showInStock, setShowInStock] = useState(true);


  const products = [
    { id: 1, name: "Laptop", price: 55000, available: true },
    { id: 2, name: "Headphones", price: 2000, available: false },
    { id: 3, name: "Keyboard", price: 1500, available: true },
    { id: 4, name: "Mouse", price: 800, available: false },
  ];


  if (products.length === 0) {
    return <h2>The store is empty!</h2>;
  }


  const filteredProducts = showInStock
    ? products.filter((p) => p.available)
    : products;

  return (
    <div>
      <h2 style={{color: "black",
                  backgroundColor: "paleturquoise",
                  padding: "20px",}}>Product Gallery</h2>


      <button onClick={() => setShowInStock((prev) => !prev)}>
        {showInStock ? "Show All Products" : "Show Only In-Stock"}
      </button>


      {filteredProducts.length === 0 && (
        <p>No products available under current filter settings.</p>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: "15px",
          marginTop: "15px",
          color: "black",
          backgroundColor: "paleturquoise"
        }}
      >
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default ProductGallery;