import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const Content: React.FC = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <main style={{ padding: "20px" }}>
      <p>Nội dung hiển thị ở theme <b>{theme}</b></p>
    </main>
  );
};

export default Content;
