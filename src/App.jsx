import { Link, Route, Routes } from "react-router-dom";
import PokeList from "./PokeList/PokeList";
import PokePage from "./PokePage/PokePage";
import NotFoundPage from "./NotFoundPage/NotFoundPage";
import Squad from "./Squad/Squad";
import { useSquad } from "./squad";
import "./App.css";

export function App() {
  const squadCount = useSquad((state) => state.pokemons.length);

  return (
    <>
      <header className="header">
        <Link to="/pokedex" className="link">
          Pokédex
        </Link>
        <Link to="/equipe" className="link">
          Equipe({squadCount}/6)
        </Link>
      </header>

      <Routes>
        <Route path="/pokedex" element={<PokeList />} />
        <Route path="/pokemon/:name" element={<PokePage />} />
        <Route path="/equipe" element={<Squad />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
