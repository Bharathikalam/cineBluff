import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import CollectionHeader from "./components/CollectionHeader";
import MovieList from "./components/MovieList";
import HeroSlider from "./components/HeroSlider";

import "./styles/theme.css";
import "./styles/layout.css";
import "./styles/cards.css";   

function App() {
  const [collection, setCollection] = useState(null);

  useEffect(() => {
    fetch("https://api.themoviedb.org/3/collection/10?language=en-US", {
      headers: {
        Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzY2RkOWUxMTg3ZjVkZjlhYzE1MjU4YjMxMTk2MWI5MCIsIm5iZiI6MTc2ODI4NTIzMS40MDMsInN1YiI6IjY5NjVlNDJmNzFlNGQ4M2E3NGE0MmYxOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.c_PbhZVLsUgZc_JYSaQ3a9a2dX30UBkZ3H4oRnGk3nA",
        accept: "application/json",
      },
    })
      .then((res) => res.json())
      .then(setCollection)
      .catch(console.error);
  }, []);

  if (!collection) return <h2 className="loading">Loading...</h2>;

  return (
    <div className="page-container">
      <Navbar />
      <HeroSlider movies={collection.parts} />
      <CollectionHeader {...collection} />
      <MovieList movies={collection.parts} />
    </div>
  );
}

export default App;
