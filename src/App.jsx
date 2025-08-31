import { Route, Routes} from "react-router";
import ScrollToTop from "./ScrollToTop";
import Home from "./Home";
import About from "./About";
import Projects from "./Projects";
import Blog from "./Blog";
import Navbar from "./Navbar";
import "./App.css";
import CardDetail from "./CardDetail";

function App() {
  return (
    <div>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />
        <Route
          path="/about"
          element={<About />}
        />
        <Route
          path="/projects"
          element={<Projects  />}
        />
        <Route
          path="/blog"
          element={
            <Blog  />
          }
        />
        <Route path="/blog/cardDetail" element={<CardDetail />} />
      </Routes>
    </div>
  );
}
export default App;
