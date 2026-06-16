import React from 'react';

export default function CityList({ countryId, state, onDeleteCity }) {
  return (
    <div className="city-list">
      {state.cities.length === 0 && <p className="muted">No cities.</p>}
      <ul>
        {state.cities.map((city, idx) => (
          <li key={idx} className="city-item">
            <span>{city}</span>
            <button className="small" onClick={() => onDeleteCity(countryId, state.id, idx)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
