
function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">StreamVibe</h1>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/">TV Shows</a>
        <a href="/">Movies</a>
        <a href="/">My List</a>
      </div>

      <button className="profile-btn">Profile</button>
    </nav>
  );
}

export default Navbar;
