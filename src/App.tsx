import { Routes, Route, Navigate } from "react-router-dom";
import Store from "./components/pages/Store/main";
import Library from "./components/pages/Library/main";
import Community from "./components/pages/Community/main";
import Categories from "./components/pages/Categories/main";
import Support from "./components/pages/Support/main";
import GameDetail from "./components/pages/GameDetail/main";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/store" replace />} />
      <Route path="/store" element={<Store />} />
      <Route path="/library" element={<Library />} />
      <Route path="/community" element={<Community />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/support" element={<Support />} />
      <Route path="/game/:id" element={<GameDetail />} />
    </Routes>
  );
}

export default App;
