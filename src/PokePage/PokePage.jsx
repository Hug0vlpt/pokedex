import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useSquad } from "../squad";
import styles from "./PokePage.module.css";

export default function PokePage() {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [species, setSpecies] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState(false);

  const squad = useSquad((state) => state.pokemons);
  const addPokemon = useSquad((state) => state.addPokemon);

  useEffect(() => {
    let cancelled = false;

    async function loadPokemon() {
      setLoading(true);
      setPokemon(null);
      setNotFound(false);
      setError(false);
      setSpecies(null);

      try {
        const apiUrl = import.meta.env.VITE_POKE_API.replace(/\/$/, "");
        const response = await fetch(
          `${apiUrl}/${encodeURIComponent(name.toLowerCase())}`,
        );

        if (response.status === 404) {
          if (!cancelled) setNotFound(true);
          return;
        }
        if (!response.ok) throw new Error("Failed to load Pokémon");

        const data = await response.json();

        const speciesResponse = await fetch(data.species.url);
        if (!speciesResponse.ok) {
          throw new Error("Failed to load Pokémon species");
        }
        const speciesData = await speciesResponse.json();

        const frenchName =
          speciesData.names.find((entry) => entry.language.name === "fr")
            ?.name ?? data.name;

        const frenchDescription =
          speciesData.flavor_text_entries
            .find((entry) => entry.language.name === "fr")
            ?.flavor_text.replace(/[\n\f\r]+/g, " ")
            .trim() ?? "Description française indisponible.";

        if (!cancelled) {
          setPokemon(data);
          setSpecies({ name: frenchName, description: frenchDescription });
        }
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadPokemon();
    return () => {
      cancelled = true;
    };
  }, [name]);

  useEffect(() => {
    if (!species) return;

    document.title = `${species.name} · Pokédex`;

    return () => {
      document.title = "Pokédex";
    };
  }, [species]);

  if (loading) return <p>Chargement...</p>;
  if (notFound) return <p>Ce Pokémon n'existe pas.</p>;
  if (error) return <p>Erreur de chargement.</p>;

  const image =
    pokemon.sprites.other?.["official-artwork"]?.front_default ??
    pokemon.sprites.front_default;

  const inSquad = squad.some((poke) => poke.id === pokemon.id);
  const squadFull = squad.length >= 6;
  const primaryType = pokemon.types[0]?.type.name ?? "unknown";

  function handleAdd() {
    addPokemon({
      id: pokemon.id,
      name: pokemon.name,
      type: primaryType,
      image,
    });
  }

  return (
    <main className={styles.page}>
      <Link className={styles.backLink} to="/pokedex">
        ← Retour à la liste
      </Link>

      <section className={styles.card}>
        <header className={styles.header}>
          <div>
            <p className={styles.number}>Pokémon #{pokemon.id}</p>
            <h1>{species?.name ?? pokemon.name}</h1>
          </div>

          {image && (
            <img className={styles.image} src={image} alt={pokemon.name} />
          )}
        </header>

        {species?.description && (
          <p className={styles.description}>{species.description}</p>
        )}

        <nav
          className={styles.navigation}
          aria-label="Navigation entre Pokémon"
        >
          {pokemon.id > 1 ? (
            <Link to={`/pokemon/${pokemon.id - 1}`}>← Pokémon précédent</Link>
          ) : (
            <span />
          )}

          {pokemon.id < 151 && (
            <Link to={`/pokemon/${pokemon.id + 1}`}>Pokémon suivant →</Link>
          )}
        </nav>

        <div className={styles.details}>
          <p>
            <strong>Types :</strong>{" "}
            {pokemon.types.map(({ type }) => type.name).join(", ")}
          </p>
          <p>
            <strong>Taille :</strong> {(pokemon.height / 10).toFixed(1)} m
          </p>
          <p>
            <strong>Poids :</strong> {(pokemon.weight / 10).toFixed(1)} kg
          </p>
        </div>

        <section className={styles.statsSection}>
          <h2>Statistiques</h2>
          <ul className={styles.statsList}>
            {pokemon.stats.map(({ stat, base_stat }) => (
              <li className={styles.stat} key={stat.name}>
                <span>{stat.name}</span>
                <strong>{base_stat}</strong>
              </li>
            ))}
          </ul>
        </section>

        <button
          className={styles.squadButton}
          type="button"
          onClick={handleAdd}
          disabled={inSquad || squadFull}
        >
          {inSquad
            ? "Déjà dans l'équipe"
            : squadFull
              ? "Équipe complète"
              : "Ajouter à l'équipe"}
        </button>
      </section>
    </main>
  );
}
