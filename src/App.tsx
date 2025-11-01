import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.tsx";
import Cyberpunk from "./pages/Cyberpunk2077.tsx";
import Navbar from "./components/Navbar.tsx";
import './App.css'
import BF6 from "./pages/Battlefield 6.tsx";
import RDR2 from "./pages/Reddead2.tsx";

function App() {
 return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Cyberpunk" element={<Cyberpunk />} />
        <Route path="/BF6" element={<BF6 />} />
        <Route path="/RDR2" element={<RDR2 />} />
      </Routes>
    </>
  );
}

export default App
