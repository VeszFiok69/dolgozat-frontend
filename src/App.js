import React from "react";
import { ApiProvider } from "./context/ApiContext";
import Vizsga from "./components/Vizsga";
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';

function App() {
  return (
    <ApiProvider>
    <div className="App">
      <header>
      <h1>Szótár</h1>
      </header>
      <div className="tartalom"> 
      <h2>Szavak</h2>
      <div className="vizsga">
      <Vizsga/>
      </div>
      </div>
    </div>
    </ApiProvider>
  );
}

export default App;