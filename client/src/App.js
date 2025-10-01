import React, { useState } from 'react';

function App() {
  

  return (
    <div className="container">
      <h1>Candidate TODO App</h1>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <input
          type="text"
         
          placeholder="Enter a todo"
          style={{ flex: 1, padding: '0.5rem', borderRadius: 4, border: '1px solid #ccc' }}
        />
        <button style={{ padding: '0.5rem 1rem', borderRadius: 4, background: '#007bff', color: '#fff', border: 'none' }}>
          Add
        </button>
      </div>
      {/* Implement your todo list UI here */}
    </div>
  );
}

export default App;
