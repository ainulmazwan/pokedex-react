import React, { useState, useEffect } from "react";
/* INSTRUCTION: Import the fetchPokemons and fetchTypes functions from the utils/api file */
import { getPokemons, getTypes } from "./utils/api";

/* INSTRUCTION: Import the Filters, and PokemonGrid components */
import Filters from "./components/Filters";
import PokemonGrid from "./components/PokemonGrid";

function App() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  /* INSTRUCTION: Create a state for pokemons and types */
  const [pokemons, setPokemons] = useState([]);
  const [types, setTypes] = useState([]);

  /* 
        INSTRUCTION: 
        - Use the useEffect hook to fetch pokemons. 
    */
  useEffect(() => {
    getPokemons(search, type).then((data) => {
      setPokemons(data);
    });
  }, [search, type]);

  /* INSTRUCTION: Use the useEffect hook to fetch types */
  useEffect(() => {
    getTypes().then((data) => {
      setTypes(data);
    });
  }, []);

  /* INSTRUCTION: Create functions to handle search change */
  const handleSearchChange = (newSearch) => {
    setSearch(newSearch);
  };

  const handleTypeChange = (newType) => {
    /* INSTRUCTION: Update the type state */
    setType(newType);
  };

  return (
    <div className="app">
      <h1>Pokedex</h1>
      <Filters
        types={types}
        /* INSTRUCTION: 
                    - Pass the search and type states as props to the Filters component
                    - Pass the types data as props to the Filters component
                */
        type={type}
        search={search}
        onTypeChange={handleTypeChange}
        onSearchChange={handleSearchChange}
        /* 
                    INSTRUCTION:
                    - Pass the handleSearchChange functions as props to the Filters component
                */
      />
      <PokemonGrid
        pokemons={pokemons}
        /* 
                INSTRUCTION:
                    - Pass the pokemons states as props to the PokemonGrid component
                */
      />
    </div>
  );
}

export default App;
