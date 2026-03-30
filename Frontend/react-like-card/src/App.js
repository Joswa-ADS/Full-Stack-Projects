import React from "react";
import Card from "./Card";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>❤️ React Like Card Project</h1>

      <Card title="Learn React Basics" />
      <Card title="Build Mini Projects" />
      <Card title="Master useState Hook" />
    </div>
  );
}

export default App;
