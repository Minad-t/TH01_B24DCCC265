import React, { useState } from "react";

function ProductItem({ product, addToCart }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px", width: "200px" }}>
      <h4>{product.name}</h4>
      <p>Giá: {product.price}đ</p>
      <button onClick={() => addToCart(product)}>Thêm vào giỏ</button>
    </div>
  );
}

function ShoppingCart() {
  const [cart, setCart] = useState([]);
  const products = [
    { id: 1, name: "Sản phẩm A", price: 100 },
    { id: 2, name: "Sản phẩm B", price: 200 },
    { id: 3, name: "Sản phẩm C", price: 300 },
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <div style={{ marginBottom: "40px" }}>
      <h2>Bài 4: Giỏ hàng</h2>
      <p>
        Giỏ hàng: {cart.length} sản phẩm, tổng tiền: {total}
      </p>
      <div style={{ display: "flex" }}>
        {products.map((p) => (
          <ProductItem key={p.id} product={p} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}

export default ShoppingCart;
