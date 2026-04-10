import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">
      <div className="card">
        <h1>🚀 Welcome</h1>
        <p>This is your Dockerized React App</p>
        <button onClick={() => alert("Hello Abhishek!")}>
          Click Me
        </button>
      </div>
    </div>
  );
}

export default App;