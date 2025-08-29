import React, { useState, useEffect } from "react";

const KeyTracker: React.FC = () => {
  const [lastKey, setLastKey] = useState<string>("");

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      setLastKey(event.key);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "48px",
        fontWeight: "bold",
        fontFamily: "sans-serif",
      }}
    >
      {lastKey ? `Phím vừa nhấn: ${lastKey}` : "Nhấn một phím bất kỳ..."}
    </div>
  );
};

export default KeyTracker;
