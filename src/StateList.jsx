import React from 'react';
import CityList from './CityList.jsx';

export default function StateList({ country, onEditState, onDeleteState, onAddCity, onDeleteCity }) {
  return (
    <div className="state-list">
      {country.states.length === 0 && <p className="muted">No states. Add one!</p>}
      {country.states.map(state => (
        <div key={state.id} className="state-item">
          <div className="state-header">
            <span className="state-name">{state.name}</span>
            <div className="actions">
              <button onClick={() => onEditState(country.id, state.id)}>Edit</button>
              <button onClick={() => onDeleteState(country.id, state.id)}>Delete</button>
              <button onClick={() => onAddCity(country.id, state.id)}>Add City</button>
            </div>
          </div>
          <CityList
            countryId={country.id}
            state={state}
            onDeleteCity={onDeleteCity}
          />
        </div>
      ))}
    </div>
  );
}
