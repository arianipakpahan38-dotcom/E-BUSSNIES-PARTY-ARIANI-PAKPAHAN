// server.js
const express = require("express");
const app = express();
let students = require("./data/students");

app.use(express.json()); 


app.get("/students", (req, res) => {
  res.json(students);
});


app.get("/students/:id", (req, res) => {
  const student = students.find(s => s.id == req.params.id);
  if (!student) return res.status(404).json({ message: "Mahasiswa tidak ditemukan" });
  res.json(student);
});


app.post("/students", (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    jurusan: req.body.jurusan,
    angkatan: req.body.angkatan,
    ipk: req.body.ipk
  };
  students.push(newStudent);
  res.status(201).json({ message: "Mahasiswa berhasil ditambahkan", data: newStudent });
});


app.put("/students/:id", (req, res) => {
  const student = students.find(s => s.id == req.params.id);
  if (!student) return res.status(404).json({ message: "Mahasiswa tidak ditemukan" });

  student.name = req.body.name || student.name;
  student.jurusan = req.body.jurusan || student.jurusan;
  student.angkatan = req.body.angkatan || student.angkatan;
  student.ipk = req.body.ipk || student.ipk;

  res.json({ message: "Data mahasiswa berhasil diperbarui", data: student });
});


app.delete("/students/:id", (req, res) => {
  const index = students.findIndex(s => s.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: "Mahasiswa tidak ditemukan" });

  students.splice(index, 1);
  res.json({ message: "Mahasiswa berhasil dihapus" });
});


app.listen(3000, () => {
  console.log("Server berjalan di http://localhost:3000");
});
