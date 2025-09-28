import React from "react"; 
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import "./App.css";

function App() {
  return (
    <Router>
      <div>
        <h1>Implementación y Despliegue</h1>

        <nav>
          <ul>
            <li><Link to="/home">Ir a Home</Link></li>
            <li><Link to="/about">Ir a About</Link></li>
          </ul>
        </nav>

        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;