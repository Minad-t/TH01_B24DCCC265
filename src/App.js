import React, { useState } from "react";
import TextCounter from "./components/TextCounter";
import TrafficLight from "./components/TrafficLight";
import TodoList from "./components/TodoList";
import ShoppingCart from "./components/ShoppingCart";
import RegisterForm from "./components/RegisterForm";

export default function App() {
  const [selected, setSelected] = useState("text");

  const renderComponent = () => {
    switch (selected) {
      case "text":
        return <TextCounter />;
      case "light":
        return <TrafficLight />;
      case "todo":
        return <TodoList />;
      case "cart":
        return <ShoppingCart />;
      case "form":
        return <RegisterForm />;
      default:
        return <h3>Chọn một bài tập từ menu</h3>;
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📘 Menu Bài tập React</h1>

      {/* Menu chọn bài */}
      <nav style={{ marginBottom: "20px" }}>
        <button onClick={() => setSelected("text")}>Bài 1: Đếm ký tự</button>
        <button onClick={() => setSelected("light")}>Bài 2: Đèn giao thông</button>
        <button onClick={() => setSelected("todo")}>Bài 3: To-do List</button>
        <button onClick={() => setSelected("cart")}>Bài 4: Giỏ hàng</button>
        <button onClick={() => setSelected("form")}>Bài 5: Form Đăng ký</button>
      </nav>

      {/* Hiển thị component được chọn */}
      {renderComponent()}
    </div>
  );
}
