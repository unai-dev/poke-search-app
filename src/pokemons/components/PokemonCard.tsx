import type { FC } from "react";
import { type Pokemon } from "../interfaces/pokemon.interface";
import { CARD_BACKGROUNDS, TYPE_COLORS } from "../constants/pokemonCardColors";

interface Props {
  pokemon?: Pokemon;
}

export const PokemonCard: FC<Props> = ({ pokemon }) => {
  if (!pokemon) {
    return <h2>Not Found</h2>;
  }

  const primaryType = pokemon!.types[0];
  const typeStyle = TYPE_COLORS[primaryType] ?? TYPE_COLORS.normal;
  const cardBg = CARD_BACKGROUNDS[primaryType] ?? CARD_BACKGROUNDS.normal;

  return (
    <>
      <article
        className={`relative w-72 mx-auto rounded-3xl overflow-hidden border border-border/50 shadow-2xl ${typeStyle.glow} transition-transform duration-300 hover:scale-[1.03] hover:-translate-y-1 mt-5`}
        aria-label={`Tarjeta de ${pokemon.name}`}
      >
        {/* Background gradient */}
        <div className={`absolute inset-0 bg-linear-to-b ${cardBg}`} />

        {/* Decorative pokeball circles */}
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full border20 border-white/5 pointer-events-none" />
        <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full border-12 border-white/5 pointer-events-none" />

        <div className="relative z-10 flex flex-col justify-center items-center">
          {/* Header */}
          <div className="flex items-center justify-between px-5 pt-5 pb-2 w-full">
            <span className="text-muted-foreground text-sm font-mono font-semibold tracking-widest">
              #{String(pokemon.id).padStart(3, "0")}
            </span>

            <div className="flex gap-1.5">
              {pokemon.types.map((type) => {
                const ts = TYPE_COLORS[type] ?? TYPE_COLORS.normal;

                return (
                  <span
                    key={type}
                    className={`${ts.bg} ${ts.text} px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider`}
                  >
                    {type}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Name */}
          <h2 className="mt-1 px-4 text-center text-2xl font-extrabold capitalize">
            {pokemon.name}
          </h2>

          {/* Image */}
          <div className="relative flex justify-center items-center h-48 mt-3">
            <div className="absolute w-36 h-36 rounded-full opacity-20 blur-2xl bg-white" />

            <img
              src={pokemon.imageURL}
              alt={pokemon.name}
              className="relative z-10 w-40 h-40 object-contain drop-shadow-2xl transition-transform duration-300 hover:scale-110"
            />
          </div>

          <div className="mx-5 h-px bg-border/50 w-full" />

          {/* Abilities */}
          <div className="px-5 py-5 w-full">
            <h3 className="mb-3 text-xs uppercase tracking-widest text-muted-foreground font-semibold">
              Habilidades
            </h3>

            <ul className="space-y-2">
              {pokemon.abilities.map((ability) => (
                <li key={ability} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />

                  <span className="capitalize text-sm font-medium">
                    {ability}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </>
  );
};
