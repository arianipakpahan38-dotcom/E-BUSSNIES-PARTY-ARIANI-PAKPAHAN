import React, { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Login Berhasil!\nEmail: ${email}`);
  };

  return (
    <div>
      <h1>Halaman Login</h1>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Masukkan email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ margin: "10px", padding: "5px" }}
        />
        <input
          type="password"
          placeholder="Masukkan password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ margin: "10px", padding: "5px" }}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
