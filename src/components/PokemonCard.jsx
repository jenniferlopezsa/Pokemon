
import { Link } from "react-router-dom";

function PokemonCard({ pokemon }) {
  return (
    <div className="pokemon-card">
      <span className="pokemon-number">
        #{pokemon.id}
      </span>

      <img
        src={pokemon.image}
        alt={pokemon.name}
        className="pokemon-image"
      />

      <h3>{pokemon.name}</h3>

      <div className="pokemon-types">
        {pokemon.types.map((type, index) => (
          <Link
            to={`/tipo/${type}`}
            className="pokemon-type"
            key={index}
          >
            {type}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default PokemonCard;

