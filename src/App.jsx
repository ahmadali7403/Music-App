import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import Home from "./pages/Home";
import Search from "./pages/Search";
import Library from "./pages/Library";
import AlbumDetail from "./pages/AlbumDetail";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />

          <Route path="/search" element={<Search />} />

          <Route path="/library" element={<Library />} />

          <Route path="/album/:id" element={<AlbumDetail />} />

          <Route path="/playlist/:id" element={<AlbumDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
