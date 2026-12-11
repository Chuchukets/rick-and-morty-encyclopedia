window.Header = function Header({ page, onNavigate }) {
  const links = [
    { id: "characters", title: "Персонажі" },
    { id: "locations", title: "Локації" },
    { id: "episodes", title: "Епізоди" },
    { id: "favorites", title: "Обране" }
  ];

  return (
    <header className="header">
      <div className="header-inner">
        <button className="logo" onClick={() => onNavigate("characters")}>
          <span className="logo-mark">R</span>
          <span>Rick and Morty</span>
        </button>

        <nav className="navigation">
          {links.map((link) => (
            <button
              key={link.id}
              className={page === link.id ? "nav-button active" : "nav-button"}
              onClick={() => onNavigate(link.id)}
            >
              {link.title}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};
