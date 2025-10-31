import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.tsx";
import Cyberpunk from "./pages/Cyberpunk2077.tsx";
import Navbar from "./components/Navbar.tsx";
import './App.css'

function App() {
 return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Cyberpunk" element={<Cyberpunk />} />
      </Routes>
    </>
  );
}

export default App
