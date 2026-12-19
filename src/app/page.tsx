import MovieCard from "@/components/MovieCard/MovieCard";
import styles from "@/components/MovieCard/MovieCard.module.css";
import ErrorAlert from "@/components/Alert";
import { th } from "date-fns/locale";

type Movie = {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  poster_path: string | null;
  vote_average: number;
  genre_ids: number[];
};

type Genre = {
  id: number;
  name: string;
};

type GenreListResponse = {
  genres: Genre[];
};

type MovieSearchResponse = {
  results: Movie[];
};

const delay = (ms: number) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export default async function Home() {
  await delay(6000);

  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) {
    throw new Error("Нет ключа");
  }

  const genresUrl = new URL("https://api.themoviedb.org/3/genre/movie/list");
  genresUrl.searchParams.set("api_key", apiKey);

  const moviesUrl = new URL("https://api.themoviedb.org/3/search/movie");
  moviesUrl.searchParams.set("query", "return");
  moviesUrl.searchParams.set("api_key", apiKey);

  const fetchGenres = async function () {
    const genreResponse = await fetch(genresUrl);
    if (!genreResponse.ok) {
      return `Failed to fetch genres: ${genreResponse.status}`;
    }
    return genreResponse;
  };

  const fetchMovies = async function () {
    const response = await fetch(moviesUrl);
    if (!response.ok) {
      return `Failed to fetch movies: ${response.status}`;
    }
    return response;
  };

  const moviesResult = await fetchMovies();

  const genresResult = await fetchGenres();

  let genresData: GenreListResponse | undefined;
  if (typeof genresResult != "string") {
    genresData = await genresResult.json();
  }

  let moviesData: MovieSearchResponse = { results: [] };
  if (typeof moviesResult != "string") {
    moviesData = await moviesResult.json();
  }

  const filmsWithGenres = moviesData.results.map((film) => {
    const filmgenre = film.genre_ids.map((id) =>
      genresData
        ? genresData.genres.find((genre) => genre.id === id)?.name
        : "Нет жанров",
    );
    return { ...film, filmgenre };
  });

  const filmsWithPosters = filmsWithGenres.map((film) => {
    const posterURL = film.poster_path
      ? `https://image.tmdb.org/t/p/w500${film.poster_path}`
      : "";
    return { ...film, posterURL };
  });

  return (
    <main>
      <h2>Все фильмы</h2>
      <p>
        Фильмы, которые я, скорее всего, не посмотрю. Их примерно{" "}
        {moviesData.results.length}
      </p>
      <section className={styles.movieList}>
        {typeof moviesResult === "string" ? (
          <ErrorAlert error={moviesResult} />
        ) : (
          filmsWithPosters.map((film) => (
            <MovieCard key={film.id} film={film} />
          ))
        )}
      </section>
    </main>
  );
}
