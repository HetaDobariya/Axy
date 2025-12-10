import logo from './logo.svg';
import './App.css';
import Test from './test.js';

function App() {

  const currentTimestamp = new Date().toLocaleTimeString();

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
        <Test currentTime={currentTimestamp} />
      </header>
    </div>
  );
}

export default App;
