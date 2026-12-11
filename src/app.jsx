function App() {
  const [page, setPage] = React.useState("characters");
  const [previousPage, setPreviousPage] = React.useState("characters");
  const [selectedCharacter, setSelectedCharacter] = React.useState(null);
  const [favorites, setFavorites] = React.useState(() => RMStorage.load("favorites", []));
  const [fanCharacters, setFanCharacters] = React.useState(() => RMStorage.load("fanCharacters", []));

  React.useEffect(() => {
    RMStorage.save("favorites", favorites);
  }, [favorites]);

  React.useEffect(() => {
    RMStorage.save("fanCharacters", fanCharacters);
  }, [fanCharacters]);

  function openCharacter(character) {
    setPreviousPage(page);
    setSelectedCharacter(character);
    setPage("details");
  }

  function toggleFavorite(character) {
    setFavorites((previousFavorites) => {
      const alreadyAdded = previousFavorites.some((item) => item.id === character.id);

      if (alreadyAdded) {
        return previousFavorites.filter((item) => item.id !== character.id);
      }

      return [...previousFavorites, character];
    });
  }

  function addFanCharacter(character) {
    setFanCharacters((previousCharacters) => [...previousCharacters, character]);
  }

  function deleteFanCharacter(id) {
    setFanCharacters((previousCharacters) => previousCharacters.filter((item) => item.id !== id));
    setFavorites((previousFavorites) => previousFavorites.filter((item) => item.id !== id));
  }

  function renderPage() {
    if (page === "characters") {
      return (
        <CharactersPage
          favorites={favorites}
          fanCharacters={fanCharacters}
          onFavorite={toggleFavorite}
          onOpen={openCharacter}
          onAddFan={addFanCharacter}
          onDeleteFan={deleteFanCharacter}
        />
      );
    }

    if (page === "locations") {
      return <LocationsPage onOpenCharacter={openCharacter} />;
    }

    if (page === "episodes") {
      return <EpisodesPage onOpenCharacter={openCharacter} />;
    }

    if (page === "favorites") {
      return <FavoritesPage favorites={favorites} onFavorite={toggleFavorite} onOpen={openCharacter} />;
    }

    if (page === "details" && selectedCharacter) {
      return (
        <CharacterDetails
          character={selectedCharacter}
          onBack={() => setPage(previousPage)}
          isFavorite={favorites.some((item) => item.id === selectedCharacter.id)}
          onFavorite={toggleFavorite}
        />
      );
    }

    return <CharactersPage favorites={favorites} fanCharacters={fanCharacters} onFavorite={toggleFavorite} onOpen={openCharacter} onAddFan={addFanCharacter} onDeleteFan={deleteFanCharacter} />;
  }

  return (
    <>
      <Header page={page} onNavigate={setPage} />
      <main className="main-content">{renderPage()}</main>
      <footer className="footer">
        <p>Навчальний проєкт «Енциклопедія Rick and Morty»</p>
        <p>Дані персонажів, локацій та епізодів отримуються з The Rick and Morty API.</p>
      </footer>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
