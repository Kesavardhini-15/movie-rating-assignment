type MovieRatingProps = {
  rating: number;
};

export default function MovieRating({ rating }: MovieRatingProps) {
  return (
    <div>
      <h2>Current Rating: ⭐ {rating}</h2>
    </div>
  );
}