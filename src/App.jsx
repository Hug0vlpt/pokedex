import { Link, Route, Routes } from "react-router-dom";
import PokeList from "./PokeList/PokeList";
import PokePage from "./PokePage/PokePage";
import NotFoundPage from "./NotFoundPage/NotFoundPage";
import "./App.css";

export function App() {
  return (
    <>
      <header>
        <Link to="/">Pokédex</Link>
      </header>

      <Routes>
        <Route path="/" element={<PokeList />} />
        <Route path="/pokemon/:name" element={<PokePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
