import './App.css';

function App() {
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
        <input type="text" placeholder="Starting Location" />
        <br /><br />

        <input type="text" placeholder="Destination" />
        <br /><br />

        <button type="submit">Plan Journey</button>
      </form>

      <h2>Estimated Travel Costs</h2>
      <table border="1">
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
      </table>
    </div>
  );
}

export default App;