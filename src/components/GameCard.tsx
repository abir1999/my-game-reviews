interface Props {
  title: string;
  image: string;
  shortReview: string;
}

export default function GameCard({ title, image, shortReview }: Props) {
  return (
    <div className="card">
      <img src={image} alt={title} />
      <h2>{title}</h2>
      <p>{shortReview}</p>
    </div>
  );
}
