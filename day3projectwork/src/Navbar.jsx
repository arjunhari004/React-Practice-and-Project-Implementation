import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>MyCollege</h2>

      <div className="navlinks">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
