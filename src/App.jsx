
import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import BlogPage from "./pages/BlogPage";
import Footer from "./components/Footer";
import GSTCalculator from "./pages/GSTCalculator";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
         <Route path="/" element={<BlogPage />} />
        <Route path="/gst-calculator" element={<GSTCalculator />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
