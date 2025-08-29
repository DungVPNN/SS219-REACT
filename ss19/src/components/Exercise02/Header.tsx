import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const Header: React.FC = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header style={{ padding: "10px" }}>
      <h1>Ứng dụng React - Theme: {theme}</h1>
      <button onClick={toggleTheme}>Đổi theme</button>
    </header>
  );
};

export default Header;
