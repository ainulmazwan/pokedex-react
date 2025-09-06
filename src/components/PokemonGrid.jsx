import React from "react";

const PokemonGrid = (props) => {
  const { pokemons } = props;
  return (
    <div className="pokemon-grid">
      {/* 
                INSTRUCTION: 
                if pokemons data is available, display the pokemons in a 3-columns grid. 
                You may use the css class "pokemon-card" to style each pokemon card.
                if not, display a "No pokemons found." message 
            */}
      {pokemons ? (
        pokemons.map((pokemon) => (
          <div className="pokemon-card" key={pokemon.name}>
            <h3>{pokemon.name}</h3>
            <p>Type: {pokemon.type}</p>
            <p>Level: {pokemon.level}</p>
          </div>
        ))
      ) : (
        <p>No pokemons found</p>
      )}
    </div>
  );
};

export default PokemonGrid;
