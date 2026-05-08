import { useState } from 'react';
import './App.css';

function App() {

  const [startingLocation, setStartingLocation] = useState("");
  const [destination, setDestination] = useState("");
  const [recommendedRoute, setRecommendedRoute] = useState("");

  const [distance, setDistance] = useState("");
  const [transport, setTransport] = useState("Bus");
  const [estimatedCost, setEstimatedCost] = useState("");

  const handleJourneyPlan = () => {

    if (startingLocation.trim() === "") {
      setRecommendedRoute("Please enter a starting location.");
      return;
    }

    if (destination.trim() === "") {
      setRecommendedRoute("Please enter a destination.");
      return;
    }

    if (destination.includes("Station")) {
      setRecommendedRoute(
        `Recommended route from ${startingLocation} to ${destination}: Train Service (£5)`
      );
    }

    else if (destination.includes("Park")) {
      setRecommendedRoute(
        `Recommended route from ${startingLocation} to ${destination}: Bike Hire (£3)`
      );
    }

    else {
      setRecommendedRoute(
        `Recommended route from ${startingLocation} to ${destination}: Bus Service (£2)`
      );
    }
  };

  const calculateFare = () => {

    if (distance === "") {
      setEstimatedCost("Please enter a distance.");
      return;
    }

    if (distance <= 0) {
      setEstimatedCost("Distance must be greater than 0.");
      return;
    }

    let cost = 0;

    if (transport === "Bus") {
      cost = distance * 1;
    }

    else if (transport === "Train") {
      cost = distance * 2;
    }

    else if (transport === "Bike Hire") {
      cost = distance * 0.5;
    }

    setEstimatedCost(`Estimated ${transport} fare: £${cost}`);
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

      <form>

        <input
          type="text"
          placeholder="Starting Location"
          value={startingLocation}
          onChange={(e) => setStartingLocation(e.target.value)}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />

        <br /><br />

        <button
          type="button"
          onClick={handleJourneyPlan}
        >
          Plan Journey
        </button>

      </form>

      <p>{recommendedRoute}</p>

      <h2>Fare Estimator</h2>

      <input
        type="number"
        placeholder="Distance (miles)"
        value={distance}
        onChange={(e) => setDistance(e.target.value)}
      />

      <br /><br />

      <select
        value={transport}
        onChange={(e) => setTransport(e.target.value)}
      >
        <option>Bus</option>
        <option>Train</option>
        <option>Bike Hire</option>
      </select>

      <br /><br />

      <button
        type="button"
        onClick={calculateFare}
      >
        Estimate Fare
      </button>

      <p>{estimatedCost}</p>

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