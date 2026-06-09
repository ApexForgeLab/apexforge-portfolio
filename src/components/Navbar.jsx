function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo-section">
        <img src="/logo.png" alt="ApexForge Logo" />
        <h2>ApexForge Labs</h2>
      </div>

      <ul>
        <li>Home</li>
        <li>About</li>
        <li>Services</li>
        <li>Projects</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;