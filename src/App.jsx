// src/App.jsx

import NavBar from "./components/navbar";
import ItemListContainer from "./components/ItemListContainer";
import "./App.css";

function App() {
  return (
    <>
      <NavBar />
      <main className="main-content">
        <ItemListContainer greeting="¡Bienvenido a S&N Verdulería!" />
      </main>
    </>
  );
}

export default App;
