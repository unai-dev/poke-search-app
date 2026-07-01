import { CustomHeader } from "../../shared/components/CustomHeader";
import { SearchBar } from "../../shared/components/SearchBar";
import { PokemonCard } from "../components/PokemonCard";
import { PreviousTerms } from "../components/PreviousTerms";
import { usePokemon } from "../hooks/usePokemon";

export const SearchPokemon = () => {
  const { pokemon, previousTerms, handleSearch, handleTermClicked } =
    usePokemon();
  return (
    <>
      <CustomHeader
        title="Buscador de Pokemons"
        description="Busca tus pokemons favoritos"
      />
      <SearchBar placeholder="Buscar pokemons" onQuery={handleSearch} />
      <PreviousTerms terms={previousTerms} onTermClicked={handleTermClicked} />

      {pokemon && <PokemonCard pokemon={pokemon} />}
    </>
  );
};
