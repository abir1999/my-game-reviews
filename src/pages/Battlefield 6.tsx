import { Link } from "react-router-dom";
import cp_box from "../assets/bf6_box.jpg";
import cp1 from "/screenshots/bf6_1.jpg";
import cp2 from "/screenshots/bf6_2.jpg";
import cp3 from "/screenshots/bf6_3.jpg";
import EmblaCarousel from "../components/EmblaCarousel";

export default function BF6() {

  const screenshots = [cp1, cp2, cp3];

  return (
    
    <div className="p-6 max-w-3xl mx-auto">
      <Link to="/" className="text-blue-400 hover:underline">← Back</Link>
      <h1 className="text-4xl mt-4 mb-2">Battlefield</h1>
       <div className="w-64 aspect-rectangle flex object-center overflow-hidden rounded-lg">
        <img src={cp_box} alt="Cyberpunk Box art" className="rounded-lg w-full mb-4" />
       </div>
      <p>
        There is a lot of see here.
      </p>
      <p>Here you could add screenshots, tips, lore, or any extra information you want.</p>
      <h2 className="text-2xl mt-6 mb-2">Screenshots</h2>
       <EmblaCarousel images={screenshots} altPrefix="Cyberpunk 2077 screenshots" />
    </div>
  );
}
