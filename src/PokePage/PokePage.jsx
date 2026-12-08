import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function PokePage() {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [species, setSpecies] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState(false);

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

  return (
    <main>
      <Link to="/">← Retour à la liste</Link>

      <h1>
        #{pokemon.id} {species?.name ?? pokemon.name}
      </h1>

      <p>{species?.description}</p>

      <nav aria-label="Navigation entre Pokémon">
        {pokemon.id > 1 && (
          <Link to={`/pokemon/${pokemon.id - 1}`}>← Pokémon précédent</Link>
        )}

        {pokemon.id < 151 && (
          <Link to={`/pokemon/${pokemon.id + 1}`}>Pokémon suivant →</Link>
        )}
      </nav>

      {image && <img src={image} alt={pokemon.name} />}

      <p>Types : {pokemon.types.map(({ type }) => type.name).join(", ")}</p>
      <p>Taille : {(pokemon.height / 10).toFixed(1)} m</p>
      <p>Poids : {(pokemon.weight / 10).toFixed(1)} kg</p>

      <h2>Statistiques</h2>
      <ul>
        {pokemon.stats.map(({ stat, base_stat }) => (
          <li key={stat.name}>
            {stat.name}: {base_stat}
          </li>
        ))}
      </ul>
    </main>
  );
}
