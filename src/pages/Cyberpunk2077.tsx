import { Link } from "react-router-dom";
import cp_box from "../assets/cp_box.jpg";

export default function Cyberpunk() {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Link to="/" className="text-blue-400 hover:underline">← Back</Link>
      <h1 className="text-4xl mt-4 mb-2">Cyberpunk 2077</h1>
      <img src={cp_box} alt="Cyberpunk Box art" className="rounded-lg w-full mb-4" />
      <p>
        There is a lot of see here.
      </p>
      <p>Here you could add screenshots, tips, lore, or any extra information you want.</p>
      <img src="/screenshots/cp1.jpg" className="screenshot" />
      <img src="/screenshots/cp2.jpg" className="screenshot" />
      <img src="/screenshots/cp3.jpg" className="screenshot" />
    </div>
  );
}
