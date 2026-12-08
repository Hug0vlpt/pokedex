import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import PokeList from "./PokeList/PokeList";

function App() {
  console.log("Pokédex");

  return (
    <>
      <PokeList />
    </>
  );
}

export default App;
