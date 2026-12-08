import { useEffect, useState } from "react";
import PokeCard from "../PokeCard/PokeCard";
import { useSquad } from "../squad";
import styles from "./PokeList.module.css";

export function PokeList() {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retry, setRetry] = useState(0);

  const imgApiUrl = import.meta.env.VITE_POKE_IMG_API;
  const squad = useSquad((state) => state.pokemons);

  useEffect(() => {
    let cancelled = false;

    async function loadPokemon() {
      setLoading(true);
      setError(null);

      try {
        const apiUrl = import.meta.env.VITE_POKE_API;
        const response = await fetch(`${apiUrl}?limit=151`);
        if (!response.ok) throw new Error("Failed to load Pokémon");

        const data = await response.json();

        const pokemonWithTypes = await Promise.all(
          data.results.map(async (poke) => {
            const detailsResponse = await fetch(poke.url);
            if (!detailsResponse.ok) {
              throw new Error("Failed to load Pokémon details");
            }

            const details = await detailsResponse.json();

            return {
              ...poke,
              type: details.types[0]?.type.name ?? "unknown",
            };
          }),
        );

        if (!cancelled) setPokemon(pokemonWithTypes);
      } catch (err) {
        if (!cancelled) setError(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadPokemon();

    return () => {
      cancelled = true;
    };
  }, [retry]);

  if (loading) return <p>Chargement...</p>;
  if (error) {
    return (
      <div>
        <p>Erreur de chargement</p>
        <button onClick={() => setRetry((current) => current + 1)}>
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div className={styles.pokeList}>
      {pokemon.map((poke) => {
        const pokeId = Number(poke.url.split("/").filter(Boolean).pop());

        const inSquad = squad.some((member) => member.id === pokeId);

        return (
          <PokeCard
            key={poke.url}
            pokeId={pokeId}
            pokeName={poke.name}
            pokeType={poke.type}
            pokeImgLink={`${imgApiUrl}/${pokeId}.png`}
            inSquad={inSquad}
          />
        );
      })}
    </div>
  );
}

export default PokeList;
