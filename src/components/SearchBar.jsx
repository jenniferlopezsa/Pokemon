
function SearchBar() {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Buscar Pokémon..."
        className="search-input"
      />

      <button className="search-button">
        Buscar
      </button>
    </div>
  );
}

export default SearchBar;
