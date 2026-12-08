import { useSquad } from "../squad";
import PokeCard from "../PokeCard/PokeCard";
import styles from "./Squad.module.css";

export default function Squad() {
  const squad = useSquad((state) => state.pokemons);
  const removePokemon = useSquad((state) => state.removePokemon);

  if (squad.length === 0) {
    return <p>Votre équipe est vide.</p>;
  }

  return (
    <div>
      {squad.map((poke) => (
        <div key={poke.id}>
          <PokeCard
            pokeId={poke.id}
            pokeName={poke.name}
            pokeType={poke.type}
            pokeImgLink={poke.image}
            inSquad
          />
          <button type="button" 
            className={styles.squadButton}
            onClick={() => removePokemon(poke.id)}
          >
            Retirer
          </button>
        </div>
      ))}
    </div>
  );
}
