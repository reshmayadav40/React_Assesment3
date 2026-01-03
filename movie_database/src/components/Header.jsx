const Header = ({ title = "Movie Showcase" }) => {
  return (
    <header className="site-header">
      <h1>{title}</h1>
      <nav>
        <span>Home</span>
        <span>Movies</span>
      </nav>
    </header>
  );
};

export default Header;
