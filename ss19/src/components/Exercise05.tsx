import React, { useState } from "react";

const quotes: string[] = [
  "Học, học nữa, học mãi.",
  "Thất bại là mẹ thành công.",
  "Không gì là không thể.",
  "Kiến tha lâu đầy tổ.",
  "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau."
];

const RandomQuote: React.FC = () => {
  const [quote, setQuote] = useState<string>("Nhấn nút để lấy câu nói ngẫu nhiên!");

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div
      style={{
        padding: "20px",
        textAlign: "center",
        fontFamily: "sans-serif",
      }}
    >
      <h2>Câu nói ngẫu nhiên</h2>
      <p style={{ fontSize: "18px", margin: "20px 0", fontStyle: "italic" }}>
        "{quote}"
      </p>
      <button
        onClick={getRandomQuote}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
          backgroundColor: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
        }}
      >
        Lấy câu nói mới
      </button>
    </div>
  );
};

export default RandomQuote;
