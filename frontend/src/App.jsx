import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Search from "./pages/Search";
import Cart from "./pages/Cart";
import About from "./pages/About";
import "./index.css";

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <Router>
          <div className="wave-bg min-h-screen relative">
            <Navbar />
            <main className="relative z-10 pt-20">
              <Routes>
                <Route path="/"       element={<Dashboard />} />
                <Route path="/search" element={<Search />}    />
                <Route path="/cart"   element={<Cart />}      />
                <Route path="/about"  element={<About />}     />
              </Routes>
            </main>
          </div>
        </Router>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
