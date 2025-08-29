import React from 'react'
import { useState } from 'react';
//Khởi tạo state giá trị người dùng nhập vào ô input
export default function Homework5() {
  const [title, setTitle] = useState("");
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  }
  return (
    <div>
      <input type="text" placeholder='Hay nhap noi dung' onChange={handleChange} />
      <p>{title}</p>
    </div>
  )
}
