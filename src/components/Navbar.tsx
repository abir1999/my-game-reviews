import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="p-4 bg-slate-900 text-white">
      <Link to="/" className="text-2xl font-bold">
        🎮 Abir’s Game Reviews
      </Link>
    </nav>
  );
}
