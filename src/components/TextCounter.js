import React, { useState } from "react";

function TextCounter() {
  const [text, setText] = useState("");
  const maxLength = 100;

  const handleChange = (e) => {
    setText(e.target.value);
  };

  const textLength = text.length;
  const isOverLimit = textLength > maxLength;

  return (
    <div style={{ marginBottom: "40px" }}>
      <h2>Bài 1: Bộ đếm ký tự</h2>
      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Nhập văn bản..."
        style={{ padding: "8px", width: "300px" }}
      />
      <p style={{ color: isOverLimit ? "red" : "black" }}>
        Số ký tự: {textLength}
      </p>
      {isOverLimit && (
        <p style={{ color: "red", fontWeight: "bold" }}>
          Bạn đã vượt quá số ký tự cho phép!
        </p>
      )}
    </div>
  );
}

export default TextCounter;
