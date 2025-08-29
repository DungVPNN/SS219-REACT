import React, { useMemo } from "react";

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

const ShoppingCart: React.FC = () => {
  const cartItems: CartItem[] = [
    { id: 1, name: "Sản phẩm A", price: 100000, quantity: 2 },
    { id: 2, name: "Sản phẩm B", price: 200000, quantity: 1 },
    { id: 3, name: "Sản phẩm C", price: 150000, quantity: 3 },
  ];

  // useMemo để tính tổng đơn hàng khi cartItems thay đổi
  const total = useMemo<number>(() => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartItems]);

  return (
    <div style={{ padding: "20px", maxWidth: "500px" }}>
      <h2>🛒 Giỏ hàng</h2>
      <ul>
        {cartItems.map((item) => (
          <li key={item.id} style={{ margin: "8px 0" }}>
            {item.name} - {item.price.toLocaleString()}đ × {item.quantity} ={" "}
            {(item.price * item.quantity).toLocaleString()}đ
          </li>
        ))}
      </ul>
      <h3>Tổng cộng: {total.toLocaleString()}đ</h3>
    </div>
  );
};

export default ShoppingCart;
