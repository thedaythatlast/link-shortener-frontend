import { useState } from 'react';
import './App.css';
import LinkShortener from './components/LinkShortener';

function App() {
  return (
    <div className="app">
      <div className="container">
        <div className="main-content fade-in-up">
          <LinkShortener />
        </div>
      </div>
    </div>
  );
}

export default App;
