
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import PokemonList from "../components/PokemonList";
import Footer from "../components/Footer";
import { pokemons } from "../store";

function Home() {
  return (
    <div className="home">
      <Header />

      <main className="main-content">
        <h2 className="main-title">
          ¡Encuentra tu Pokémon favorito!
        </h2>

        <SearchBar />

        <PokemonList pokemons={pokemons} />
      </main>

      <Footer />
    </div>
  );
}

export default Home;
