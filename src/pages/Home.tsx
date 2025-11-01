import { Link } from "react-router-dom";
import GameCard from "../components/GameCard";

const images= import.meta.glob("../assets/*.jpg", { eager: true, as: "url" });

function getImage(filename: string): string {
  const path = `../assets/${filename}`;
  const img = images[path];
  if (!img) {
    console.warn(`⚠️ Image not found: ${filename}`);
    return "";
  }
  return img as string;
}

const games = [
  {
    id: "cyberpunk-2077",
    title: "Cyberpunk 2077",
    image: getImage("cp_box.jpg"),
    shortReview: "The most authentic cyberpunk experience in a world run by corrupt megacorps",
    path: "/Cyberpunk",
  },
    {
    id: "bf6",
    title: "Battlefield 6",
    image: getImage("bf6_box.jpg"),
    shortReview: "The most authentic cyberpunk experience in a world run by corrupt megacorps",
    path: "/BF6",
  },
    {
    id: "rdr2",
    title: "Red Dead Redemption 2",
    image: getImage("rdr2_box.jpg"),
    shortReview: "The most authentic cyberpunk experience in a world run by corrupt megacorps",
    path: "/RDR2",
  },
];


export default function Home() {
  return (
    <div className="p-6">
      <h1 className="text-center text-3xl">My Favorite Games</h1>
      <div className="cards-container">
        {games.map((game) => (
            <Link key={game.id} to={game.path}>
                <GameCard title={game.title} image={game.image} shortReview={game.shortReview} />
            </Link>
        ))}
      </div>
    </div>
  );
}
