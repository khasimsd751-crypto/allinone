import React, { useState } from 'react';
import CountryList from './CountryList.jsx';
import Landing from './pages/Landing.jsx';
import About from './pages/About.jsx';
import Help from './pages/Help.jsx';
import Contact from './pages/Contact.jsx';
import worldData from './worldData.jsx';
import '../styles.css';

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [countries, setCountries] = useState(worldData);

  // Country handlers
  function addCountry() {
    const name = prompt('Enter country name:')?.trim();
    if (!name) return;
    setCountries(prev => [...prev, { id: generateId(), name, states: [] }]);
  }

  function editCountry(id) {
    const country = countries.find(c => c.id === id);
    if (!country) return;
    const newName = prompt('Enter new country name', country.name)?.trim();
    if (!newName) return;
    if (!confirm(`Update country name to "${newName}"?`)) return;
    setCountries(prev => prev.map(c => (c.id === id ? { ...c, name: newName } : c)));
  }

  function deleteCountry(id) {
    const country = countries.find(c => c.id === id);
    if (!country) return;
    if (!confirm(`Are you sure you want to delete country "${country.name}" and all its states & cities?`)) return;
    setCountries(prev => prev.filter(c => c.id !== id));
  }

  // State handlers
  function addState(countryId) {
    const name = prompt('Enter state name:')?.trim();
    if (!name) return;
    const citiesInput = prompt('Enter cities (comma separated) or leave blank:')?.trim();
    const cities = citiesInput ? citiesInput.split(',').map(s => s.trim()).filter(Boolean) : [];
    setCountries(prev => prev.map(c => {
      if (c.id !== countryId) return c;
      const newState = { id: generateId(), name, cities };
      return { ...c, states: [...c.states, newState] };
    }));
  }

  function editState(countryId, stateId) {
    const country = countries.find(c => c.id === countryId);
    if (!country) return;
    const state = country.states.find(s => s.id === stateId);
    if (!state) return;
    const newName = prompt('Enter new state name', state.name)?.trim();
    if (!newName) return;
    if (!confirm(`Update state name to "${newName}"?`)) return;
    setCountries(prev => prev.map(c => {
      if (c.id !== countryId) return c;
      return { ...c, states: c.states.map(s => (s.id === stateId ? { ...s, name: newName } : s)) };
    }));
  }

  function deleteState(countryId, stateId) {
    const country = countries.find(c => c.id === countryId);
    if (!country) return;
    const state = country.states.find(s => s.id === stateId);
    if (!state) return;
    if (!confirm(`Delete state "${state.name}" and its cities?`)) return;
    setCountries(prev => prev.map(c => {
      if (c.id !== countryId) return c;
      return { ...c, states: c.states.filter(s => s.id !== stateId) };
    }));
  }

  // City handlers
  function addCity(countryId, stateId) {
    const name = prompt('Enter city name:')?.trim();
    if (!name) return;
    setCountries(prev => prev.map(c => {
      if (c.id !== countryId) return c;
      return { ...c, states: c.states.map(s => (s.id === stateId ? { ...s, cities: [...s.cities, name] } : s)) };
    }));
  }

  function deleteCity(countryId, stateId, cityIndex) {
    const country = countries.find(c => c.id === countryId);
    if (!country) return;
    const state = country.states.find(s => s.id === stateId);
    if (!state) return;
    const cityName = state.cities[cityIndex];
    if (!confirm(`Delete city "${cityName}"?`)) return;
    setCountries(prev => prev.map(c => {
      if (c.id !== countryId) return c;
      return {
        ...c,
        states: c.states.map(s => {
          if (s.id !== stateId) return s;
          return { ...s, cities: s.cities.filter((_, i) => i !== cityIndex) };
        })
      };
    }));
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-container">
          <div className="logo">
            <h1>🌍 Country Manager</h1>
          </div>
          <nav className="navbar">
            <button
              className={`nav-btn ${currentPage === 'landing' ? 'active' : ''}`}
              onClick={() => setCurrentPage('landing')}
            >
              Home
            </button>
            <button
              className={`nav-btn ${currentPage === 'manager' ? 'active' : ''}`}
              onClick={() => setCurrentPage('manager')}
            >
              Manager
            </button>
            <button
              className={`nav-btn ${currentPage === 'about' ? 'active' : ''}`}
              onClick={() => setCurrentPage('about')}
            >
              About
            </button>
            <button
              className={`nav-btn ${currentPage === 'help' ? 'active' : ''}`}
              onClick={() => setCurrentPage('help')}
            >
              Help
            </button>
            <button
              className={`nav-btn ${currentPage === 'contact' ? 'active' : ''}`}
              onClick={() => setCurrentPage('contact')}
            >
              Contact
            </button>
          </nav>
        </div>
      </header>

      <main className="app-main">
        {currentPage === 'landing' && <Landing />}

        {currentPage === 'manager' && (
          <div className="manager-container">
            <div className="manager-header">
              <h2>Country, State & City Management System</h2>
              <div className="manager-controls">
                <button className="add-btn" onClick={addCountry}>+ Add Country</button>
              </div>
            </div>
            <CountryList
              countries={countries}
              onEditCountry={editCountry}
              onDeleteCountry={deleteCountry}
              onAddState={addState}
              onEditState={editState}
              onDeleteState={deleteState}
              onAddCity={addCity}
              onDeleteCity={deleteCity}
            />
          </div>
        )}

        {currentPage === 'about' && <About />}
        {currentPage === 'help' && <Help />}
        {currentPage === 'contact' && <Contact />}
      </main>

      <footer className="app-footer">
        <p>&copy; 2026 Country Manager. All rights reserved. | Built with React & Vite</p>
      </footer>
    </div>
  );
}
