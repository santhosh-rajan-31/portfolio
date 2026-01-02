import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import About from "./portfolio/About";
import Home from "./portfolio/Home";
import Contact from "./portfolio/Contact";
function App() {
  return (
    // outerdiv
    <div>

      {/* maindiv */}
      <div className="header">
        <BrowserRouter>
          <nav className="nav">
            <button className="homeButton"><Link to="/" style={{ color: "white", textDecoration: 'none' }} >Home</Link></button>
            <button className="homeButton"><Link to="/about" style={{ color: "white", textDecoration: 'none' }}>About</Link></button>
            <button className="homeButton"><Link to="/contact" style={{ color: "white", textDecoration: 'none' }}>Contact</Link></button>
          </nav>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </BrowserRouter>
      </div>
    </div>
  )
}
export default App