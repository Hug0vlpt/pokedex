import styles from "./PokeCard.module.css";
import { Link } from "react-router-dom";

const typeColors = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};

export function PokeCard({
  pokeId,
  pokeName,
  pokeImgLink,
  pokeType,
  inSquad = false,
}) {
  return (
    <Link
      to={`/pokemon/${encodeURIComponent(pokeName)}`}
      className={styles.cardLink}
    >
      <article
        className={styles.card}
        style={{ backgroundColor: typeColors[pokeType] ?? "#eee" }}
      >
        <div>
          <img
            className={styles.cardImg}
            src={pokeImgLink}
            alt={`${pokeName} image`}
          />
        </div>
        <div>
          <section className={styles.id}>#{pokeId}</section>
          <p className={styles.name}>{pokeName}</p>
          <p className={styles.type}>{pokeType}</p>
          {inSquad && <span>Dans l'équipe</span>}
        </div>
      </article>
    </Link>
  );
}

export default PokeCard;
