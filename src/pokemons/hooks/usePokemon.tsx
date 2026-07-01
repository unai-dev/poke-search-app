import { useRef, useState } from "react";
import type { Pokemon } from "../interfaces/pokemon.interface";
import { getPokemonByQuery } from "../actions/get-pokemon-by-query.action";

export const usePokemon = () => {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [previousTerms, setPreviousTerms] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const pokemonsCache = useRef<Record<string, Pokemon>>({});

  const handleTermClicked = async (query: string) => {
    setIsLoading(true);
    query = query.toLowerCase().trim();

    if (pokemonsCache.current[query]) {
      setPokemon(pokemonsCache.current[query]);
      return;
    }

    const pokemon = await getPokemonByQuery(query);
    setPokemon(pokemon);
    setIsLoading(false);
  };

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    query = query.toLowerCase().trim();

    if (query === "") return;

    if (previousTerms.includes(query)) return;

    if (pokemonsCache.current[query]) {
      console.log("Cargando pokemon desde la cache");
      setPokemon(pokemonsCache.current[query]);
      return;
    }

    setPreviousTerms([query, ...previousTerms].splice(0, 5));

    const pokemon = await getPokemonByQuery(query);
    console.log("Cargando pokemon desde la PokeAPI");

    setPokemon(pokemon);
    pokemonsCache.current[query] = pokemon;
    console.log({ pokemonsCache });

    setIsLoading(false);
  };

  return {
    // PROPS
    pokemon,
    previousTerms,
    isLoading,

    // METHODS
    handleSearch,
    handleTermClicked,
  };
};
