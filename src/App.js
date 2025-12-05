import React, { useState } from 'react';
import PokemonCard from './components/PokemonCard';
import pokemons from './data/pokemons.json';

function App() {
  const [likesById, setLikesById] = useState({});

  const handleLike = (id) => {
    setLikesById((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  return (
    <main style={{ maxWidth: 900, margin: '2rem auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>TP React : Props et State</h1>

      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: 16,
          marginTop: 24,
        }}
      >
        {pokemons.map((p) => (
          <PokemonCard
            key={p.id}
            name={p.name}
            type={p.type}
            imageUrl={p.imageUrl}
            likes={likesById[p.id] || 0}
            onLike={() => handleLike(p.id)}
          />
        ))}
      </section>
    </main>
  );
}

export default App;
