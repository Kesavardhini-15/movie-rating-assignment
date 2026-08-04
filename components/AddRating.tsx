"use client";

type AddRatingProps = {
  setRating: (rating: number) => void;
};

export default function AddRating({ setRating }: AddRatingProps) {
  return (
    <div>
      <h3>Rate this Movie</h3>

      {[1, 2, 3, 4, 5].map((num) => (
        <button
          key={num}
          onClick={() => setRating(num)}
          style={{ margin: "5px", padding: "10px" }}
        >
          ⭐ {num}
        </button>
      ))}
    </div>
  );
}