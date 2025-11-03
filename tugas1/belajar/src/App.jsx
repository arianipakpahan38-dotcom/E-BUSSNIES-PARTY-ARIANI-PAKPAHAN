import React from "react";
import Hello from "./Hello"; 
import PropsDesc from "./PropsDesc";

function App() {
  return (
    <div>
      {/* Memanggil komponen Hello dengan data berbeda */}
      <Hello name="Party Pakpahan" />
      <Hello name="Budi Santoso" />
      <Hello name="Sinta Marpaung" />
      <Hello name="Dewi Lestari" />
      <PropsDesc name="tuti"/>
    </div>
  );
}

export default App;