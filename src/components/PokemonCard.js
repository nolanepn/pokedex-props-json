import React from 'react';

// Composant enfant : reçoit ses données en props
function PokemonCard({ name, type, imageUrl, likes, onLike }) {
  return (
    <article
      style={{
        border: '1px solid #ddd',
        padding: 12,
        borderRadius: 8,
        width: 240,
        backgroundColor: '#fdfdfd',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}
    >
      <img
        src={imageUrl}
        alt={name}
        style={{ width: '100%', borderRadius: 6, backgroundColor: '#f5f5f5' }}
      />
      <h3>{name}</h3>
      <p>
        Type : <strong>{type}</strong>
      </p>
      <button
        onClick={onLike}
        style={{
          padding: '6px 10px',
          borderRadius: 6,
          border: 'none',
          backgroundColor: '#ffcb05',
          color: '#2a75bb',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}
      >
        Like {likes}
      </button>
    </article>
  );
}

export default PokemonCard;
