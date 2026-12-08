import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useSquad = create(
  persist(
    (set) => ({
      pokemons: [],

      addPokemon: (pokemon) =>
        set((state) => {
          const alreadyAdded = state.pokemons.some(
            (poke) => poke.id === pokemon.id,
          );

          if (alreadyAdded || state.pokemons.length >= 6) {
            return state;
          }

          return { pokemons: [...state.pokemons, pokemon] };
        }),

      removePokemon: (id) =>
        set((state) => ({
          pokemons: state.pokemons.filter((poke) => poke.id !== id),
        })),
    }),
    {
      name: "pokedex-squad",
      partialize: (state) => ({ pokemons: state.pokemons }),
    },
  ),
);
