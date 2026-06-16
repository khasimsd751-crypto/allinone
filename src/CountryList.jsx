import React from 'react';
import StateList from './StateList.jsx';

export default function CountryList({ countries, onEditCountry, onDeleteCountry, onAddState, onEditState, onDeleteState, onAddCity, onDeleteCity }) {
  return (
    <div className="country-list">
      {countries.length === 0 && <p>No countries yet. Add one!</p>}
      {countries.map(country => (
        <div key={country.id} className="country-item">
          <div className="country-header">
            <strong>{country.name}</strong>
            <div className="actions">
              <button onClick={() => onEditCountry(country.id)}>Edit</button>
              <button onClick={() => onDeleteCountry(country.id)}>Delete</button>
            </div>
          </div>
          <div className="state-section">
            <div className="state-controls">
              <button onClick={() => onAddState(country.id)}>Add State</button>
            </div>
            <StateList
              country={country}
              onEditState={onEditState}
              onDeleteState={onDeleteState}
              onAddCity={onAddCity}
              onDeleteCity={onDeleteCity}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
