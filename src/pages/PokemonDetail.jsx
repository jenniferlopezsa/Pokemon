
function PokemonDetail({ pokemon }) {
  return (
    <div className="detail-container">

      <h2>Información del Pokémon</h2>

      <div className="detail-card">

        <img
          src={pokemon.image}
          alt={pokemon.name}
          className="detail-image"
        />

        <h1>{pokemon.name}</h1>

        <p>
          Número: #{pokemon.id}
        </p>

        <p>
          Tipo: {pokemon.types.join(", ")}
        </p>

        <p>
          Altura: {pokemon.height}
        </p>

        <p>
          Peso: {pokemon.weight}
        </p>

      </div>

    </div>
  );
}

export default PokemonDetail;
