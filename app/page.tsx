"use client";

import { useState } from "react";
import AddRating from "../components/AddRating";
import MovieRating from "../components/MovieRating";

export default function Home() {
  const [rating, setRating] = useState(0);

  return (
    <main
      style={{
        textAlign: "center",
        marginTop: "50px",
      }}
    >
      <h1>🎬 Movie Rating App</h1>

      <img
        src="https://m.media-amazon.com/images/I/81218n6JFgL.jpg"
        alt="Oppenheimer"
        width={250}
      />

      <h2>Oppenheimer</h2>

      <AddRating setRating={setRating} />

      <MovieRating rating={rating} />
    </main>
  );
}