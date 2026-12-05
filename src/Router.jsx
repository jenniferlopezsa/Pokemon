
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import PokemonDetail from "./pages/PokemonDetail";
import PokemonType from "./pages/PokemonType";

import { pokemons } from "./store";

function Router() {
  const types = [
    "Planta",
    "Veneno",
    "Fuego",
    "Volador",
    "Agua",
    "Bicho"
  ];

  return (
    <BrowserRouter basename="/Pokemon">
      <Routes>
        <Route path="/" element={<Home />} />

        {pokemons.map((pokemon) => (
          <Route
            key={pokemon.id}
            path={`/pokemon/${pokemon.id}`}
            element={<PokemonDetail pokemon={pokemon} />}
          />
        ))}

        {types.map((type) => (
          <Route
            key={type}
            path={`/tipo/${type}`}
            element={
              <PokemonType
                type={type}
                pokemons={pokemons.filter((pokemon) =>
                  pokemon.types.includes(type)
                )}
              />
            }
          />
        ))}
      </Routes>
    </BrowserRouter>
  );
}

export default Router;
