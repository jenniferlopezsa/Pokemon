
import Header from "../components/Header";
import PokemonList from "../components/PokemonList";
import Footer from "../components/Footer";

function PokemonType({ type, pokemons }) {
  return (
    <div className="home">
      <Header />

      <main className="main-content">
        <h2 className="main-title">
          Pokémon de tipo {type}
        </h2>

        <PokemonList pokemons={pokemons} />
      </main>

      <Footer />
    </div>
  );
}

export default PokemonType;
