import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>DevPortfolio</h2>

      <div className="links">
        <NavLink to="/">Bosh sahifa</NavLink>
        <NavLink to="/projects">Loyihalar</NavLink>
        <NavLink to="/blog">Blog</NavLink>
        <NavLink to="/contact">Aloqa</NavLink>
      </div>
    </nav>
  );
}