import { useEffect, useState } from "react";
import { getMovies, getMoviesByGenre } from "../../services/api";
import Navbar from "../../components/Navbar/Navbar";
import Banner from "../../components/Banner/Banner";
import MovieRow from "../../components/MovieRow/MovieRow";
import SearchArea from "../../components/SearchArea/SearchArea";
import Footer from "../../components/Footer/Footer";

function Home() {
  const [movies, setMovies] = useState([]);
  const [romanceMovies, setRomanceMovies] = useState([]);
  const [actionMovies, setActionMovies] = useState([]);
  const [animationMovies, setAnimationMovies] = useState([]);
  const [horrorMovies, setHorrorMovies] = useState([]);

  const [error, setError] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    const fetchWithCache = async (key, apiCall, setter) => {
      try {
        const cached = sessionStorage.getItem(key);

        if (cached) {
          setter(JSON.parse(cached));
          return;
        }

        const res = await apiCall();
        const data = res?.data || [];

        setter(data);

        // 🔥 chỉ lưu dữ liệu cần thiết
        const slimData = data.map(movie => ({
          id: movie.id,
          title: movie.title,
          image: movie.image,
          backdrop: movie.backdrop,
        }));

        sessionStorage.setItem(
          key,
          JSON.stringify(slimData)
        );

      } catch (err) {
        console.error(err);
        setError("Cannot load movies");
      }
    };

    fetchWithCache("movies", getMovies, setMovies);
    fetchWithCache(
      "romance",
      () => getMoviesByGenre("Romance"),
      setRomanceMovies
    );

    fetchWithCache(
      "action",
      () => getMoviesByGenre("Action"),
      setActionMovies
    );

    fetchWithCache(
      "animation",
      () => getMoviesByGenre("Animation"),
      setAnimationMovies
    );

    fetchWithCache(
      "horror",
      () => getMoviesByGenre("Horror"),
      setHorrorMovies
    );
  }, []);

  if (error) {
    return <h2 style={{ color: "red" }}>{error}</h2>;
  }

  return (
    <div className="home">
      <Navbar />

      <SearchArea onResults={setSearchResults} />

      {movies.length > 0 && (
        <Banner movies={movies.slice(0, 5)} />
      )}

      <MovieRow title="🔥 Trending" movies={movies} />

      <MovieRow title="💖 Romance" movies={romanceMovies} />

      <MovieRow title="⚡ Action" movies={actionMovies} />

      <MovieRow title="🎬 Animation" movies={animationMovies} />

      <MovieRow title="👻 Horror" movies={horrorMovies} />

      <Footer />
    </div>
  );
}

export default Home;