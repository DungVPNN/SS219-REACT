import React, { useState, useRef, useEffect } from "react";

const RenderCounter: React.FC = () => {
  const [value, setValue] = useState("");
  const renderCount = useRef(0);

  useEffect(() => {
    renderCount.current += 1;
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>Render Counter</h2>
      <input
        type="text"
        placeholder="Nhập gì đó..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{ padding: "5px", marginBottom: "10px" }}
      />
      <p>Giá trị: {value}</p>
      <p>Số lần render: {renderCount.current}</p>
    </div>
  );
};

export default RenderCounter;
