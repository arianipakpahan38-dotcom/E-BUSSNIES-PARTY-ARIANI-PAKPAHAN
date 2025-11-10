import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Untuk demo kita hanya menampilkan pesan; di proyek nyata kirim ke backend.
    console.log("Data contact:", form);
    setSubmitted(true);
    // reset form
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <section>
      <h1>Contact</h1>
      <p>Isi form di bawah untuk mengirim pesan.</p>

      {submitted && <div className="alert">Terima kasih! Pesan Anda telah dikirim (demo).</div>}

      <form onSubmit={handleSubmit} className="contact-form">
        <label>
          Nama
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>

        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>

        <label>
          Pesan
          <textarea name="message" value={form.message} onChange={handleChange} rows="5" required />
        </label>

        <button type="submit">Kirim</button>
      </form>
    </section>
  );
}
