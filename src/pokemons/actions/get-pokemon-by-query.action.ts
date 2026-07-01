import { pokeAPI } from "../api/poke-api";
import type { Pokemon } from "../interfaces/pokemon.interface";
import type { PokeResponse } from "../interfaces/pokemon.response";

export const getPokemonByQuery = async (query: string): Promise<Pokemon> => {
  const { data } = await pokeAPI.get<PokeResponse>(`${query}`);

  return {
    id: data.id,
    name: data.name,
    imageURL:
      data.sprites.other?.["official-artwork"].front_default ||
      data.sprites.front_default,
    abilities: data.abilities.map((a) => {
      return a.ability?.name || "";
    }),
    types: data.types.map((t) => {
      return t.type.name;
    }),
  };
};
