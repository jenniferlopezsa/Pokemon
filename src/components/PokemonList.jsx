
import PokemonCard from "./PokemonCard";

function PokemonList({ pokemons }) {
  return (
    <section className="pokemon-list">
      <h2>Pokémon disponibles</h2>

      <div className="pokemon-grid">
        {pokemons.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
            pokemon={pokemon}
          />
        ))}
      </div>
    </section>
  );
}

export default PokemonList;
