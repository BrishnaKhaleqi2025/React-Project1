import React from "react";
import { bill, logo } from "./assets";

function App() {
  return (
    <div>
      <h1 className="text-primary">Welcome to Our Store</h1>
      <img src={logo} alt="Logo" />
      <p>{bill}</p>
    </div>
  );
}

export default App;
