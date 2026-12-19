import { Card, Tag } from "antd";
import { format } from "date-fns";

import styles from "./MovieCard.module.css";
import { Shorted } from "@/lib/disc-edit";

type MovieCardProps = {
  film: {
    id: number;
    title: string;
    overview: string;
    release_date: string;
    poster_path: string | null;
    vote_average: number;
    filmgenre: (string | undefined)[];
    posterURL: string;
  };
};

export default function MovieCard({ film }: MovieCardProps) {
  return (
    <Card className={styles.card} styles={{ body: { padding: 0 } }}>
      <div className={styles.cardBody}>
        <div className={styles.posterWrapper}>
          {film.posterURL ? (
            <img
              src={film.posterURL}
              alt={film.title}
              className={styles.posterImage}
            />
          ) : (
            <img src="#" alt={film.title}></img>
          )}
        </div>
        <div className={styles.infoWrapper}>
          <h2 className={styles.title}>{film.title}</h2>
          <span className={styles.releaseDate}>
            {film.release_date
              ? format(new Date(film.release_date), "MMMM dd, yyyy")
              : "Нема даты"}
          </span>
          <div className={styles.genresList}>
            {film.filmgenre.map(
              (genre) =>
                genre && (
                  <Tag className={styles.genreTag} key={`${film.id}-${genre}`}>
                    {genre}
                  </Tag>
                ),
            )}
          </div>
          <p className={styles.overview}>{Shorted(film.overview, 150)}</p>
        </div>
      </div>
    </Card>
  );
}
