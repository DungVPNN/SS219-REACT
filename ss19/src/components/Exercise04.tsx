import React, { useState } from "react";

const SimpleForm: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const validateName = (value: string) => {
    if (!value.trim()) return "Trường này là bắt buộc";
    return "";
  };

  const validateEmail = (value: string) => {
    if (!value.trim()) return "Trường này là bắt buộc";
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(value)) return "Email không hợp lệ";
    return "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const nameError = validateName(name);
    const emailError = validateEmail(email);

    setErrors({ name: nameError, email: emailError });

    if (!nameError && !emailError) {
      alert("Gửi thành công!");
    }
  };

  const isValid = !validateName(name) && !validateEmail(email);

  return (
    <form onSubmit={handleSubmit} style={{ padding: "20px", maxWidth: "400px" }}>
      <div style={{ marginBottom: "12px" }}>
        <label>Họ tên:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setErrors((prev) => ({ ...prev, name: validateName(e.target.value) }));
          }}
          style={{ display: "block", width: "100%", padding: "5px" }}
        />
        {errors.name && <span style={{ color: "red" }}>{errors.name}</span>}
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setErrors((prev) => ({ ...prev, email: validateEmail(e.target.value) }));
          }}
          style={{ display: "block", width: "100%", padding: "5px" }}
        />
        {errors.email && <span style={{ color: "red" }}>{errors.email}</span>}
      </div>

      <button type="submit" disabled={!isValid}>
        Gửi
      </button>
    </form>
  );
};

export default SimpleForm;
