import MovieCard from "@/components/MovieCard/MovieCard";
import styles from "@/components/MovieCard/MovieCard.module.css";
import Alert from "@/components/Alert";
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
  const genreurl = new URL("https://api.themoviedb.org/3/genre/movie/list");
  genreurl.searchParams.set("api_key", apiKey);
  const url = new URL("https://api.themoviedb.org/3/search/movie");
  url.searchParams.set("query", "return");
  url.searchParams.set("api_key", apiKey);

  const genreResponse = await fetch(genreurl);
  if (!genreResponse.ok) {
    throw new Error(`Failed to fetch genres: ${genreResponse.status}`);
  }

  const genreResponsereq = async function () {
    const genreResponse = await fetch(genreurl);
    if (!genreResponse.ok) {
      return `Failed to fetch genres: ${genreResponse.status}`;
    }
    return genreResponse;
  };
  const responsereq = async function () {
    const response = await fetch(url);
    if (!response.ok) {
      return `Failed to fetch movies: ${response.status}`;
    }
    return response;
  };
  // const response = await fetch(url);
  // if (!response.ok) {
  //   throw new Error(`Failed to fetch movies: ${response.status}`);
  // }
  const responsesuc = await responsereq();
  // if (typeof responsesuc === "string"){
  //   throw new Error(responsesuc)
  // }
  const genreResponsesuc = await genreResponsereq();
  if (typeof genreResponsesuc === "string") {
    throw new Error(genreResponsesuc);
  }

  let data: MovieSearchResponse = { results: [] };
  if (typeof responsesuc != "string") {
    data = await responsesuc.json();
  }
  const genredata: GenreListResponse = await genreResponsesuc.json();

  const genrenamesandfilms = data.results.map((film) => {
    const filmgenre = film.genre_ids.map(
      (id) => genredata.genres.find((genre) => genre.id === id)?.name,
    );
    return { ...film, filmgenre };
  });
  const filmwithposters = genrenamesandfilms.map((film) => {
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
        {data.results.length}
      </p>
      <section className={styles.movieList}>
        {typeof responsesuc === "string" ? (
          <Alert error={responsesuc} />
        ) : (
          filmwithposters.map((film) => <MovieCard key={film.id} film={film} />)
        )}
      </section>
    </main>
  );
}
