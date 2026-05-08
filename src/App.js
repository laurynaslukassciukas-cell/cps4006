import React, { useState } from 'react';
import './App.css';

function App() {
  const [start, setStart] = useState('');
  const [destination, setDestination] = useState('');
  const [message, setMessage] = useState('');

  const planJourney = () => {
    if (start === '' || destination === '') {
      setMessage('Please enter both locations.');
    } else if (destination.includes('Station')) {
      setMessage(
        `Recommended route from ${start} to ${destination}: Train Service (£5)`
      );
    } else if (destination.includes('Park')) {
      setMessage(
        `Recommended route from ${start} to ${destination}: Bike Hire (£3)`
      );
    } else {
      setMessage(
        `Recommended route from ${start} to ${destination}: Bus Service (£2)`
      );
    }
  };

  return (
    <div className="App">
      <h1>St Mary's Urban Mobility Hub</h1>

      <h2>Welcome</h2>
      <p>
        This web application helps users explore transport options
        around St Mary's University.
      </p>

      <h2>Transport Options</h2>
      <ul>
        <li>Bus Services</li>
        <li>Train Services</li>
        <li>Bike Hire</li>
        <li>Walking Routes</li>
      </ul>

      <h2>Journey Planner</h2>

      <input
        type="text"
        placeholder="Starting Location"
        value={start}
        onChange={(e) => setStart(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />

      <br /><br />

      <button onClick={planJourney}>
        Plan Journey
      </button>

      <p>{message}</p>

      <h2>Estimated Travel Costs</h2>
      <table border="1">
        <tbody>
          <tr>
            <th>Transport</th>
            <th>Estimated Cost</th>
          </tr>
          <tr>
            <td>Bus</td>
            <td>£2</td>
          </tr>
          <tr>
            <td>Train</td>
            <td>£5</td>
          </tr>
          <tr>
            <td>Bike Hire</td>
            <td>£3</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default App;