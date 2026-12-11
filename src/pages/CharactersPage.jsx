window.CharactersPage = function CharactersPage({ favorites, fanCharacters, onFavorite, onOpen, onAddFan, onDeleteFan }) {
  const [characters, setCharacters] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [pages, setPages] = React.useState(1);
  const [name, setName] = React.useState("");
  const [status, setStatus] = React.useState("");
  const [species, setSpecies] = React.useState("");
  const [gender, setGender] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    let isStale = false;

    setLoading(true);
    setError("");

    RMApi.getCharacters({ page, name, status, species, gender })
      .then((data) => {
        if (!isStale) {
          setCharacters(data.results);
          setPages(data.info.pages || 1);
        }
      })
      .catch((requestError) => {
        if (!isStale) setError(requestError.message);
      })
      .finally(() => {
        if (!isStale) setLoading(false);
      });

    return () => {
      isStale = true;
    };
  }, [page, name, status, species, gender]);

  const visibleFanCharacters = fanCharacters.filter((character) => {
    const matchesName = character.name.toLowerCase().includes(name.toLowerCase());
    const matchesStatus = !status || character.status.toLowerCase() === status.toLowerCase();
    const matchesSpecies = !species || character.species.toLowerCase() === species.toLowerCase();
    const matchesGender = !gender || character.gender.toLowerCase() === gender.toLowerCase();
    return matchesName && matchesStatus && matchesSpecies && matchesGender;
  });

  function changeName(value) {
    setName(value);
    setPage(1);
  }

  function changeStatus(value) {
    setStatus(value);
    setPage(1);
  }

  function changeSpecies(value) {
    setSpecies(value);
    setPage(1);
  }

  function changeGender(value) {
    setGender(value);
    setPage(1);
  }

  const noResults = !loading && !error && characters.length === 0 && visibleFanCharacters.length === 0;

  return (
    <div>
      <section className="page-heading">
        <h1>Персонажі</h1>
        <p>Переглядайте героїв мультсеріалу та знаходьте потрібних за допомогою фільтрів.</p>
      </section>

      <section className="filters">
        <label className="search-field">
          Пошук за ім'ям
          <input value={name} onChange={(event) => changeName(event.target.value)} placeholder="Введіть ім'я..." />
        </label>
        <label>
          Статус
          <select value={status} onChange={(event) => changeStatus(event.target.value)}>
            <option value="">Усі</option>
            <option value="alive">Alive</option>
            <option value="dead">Dead</option>
            <option value="unknown">Unknown</option>
          </select>
        </label>
        <label>
          Вид
          <input value={species} onChange={(event) => changeSpecies(event.target.value)} placeholder="Усі види" />
        </label>
        <label>
          Стать
          <select value={gender} onChange={(event) => changeGender(event.target.value)}>
            <option value="">Усі</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="genderless">Genderless</option>
            <option value="unknown">Unknown</option>
          </select>
        </label>
      </section>

      <section className="content-section">
        <h2>Офіційні персонажі</h2>
        <StateMessage loading={loading} error={error} emptyMessage={noResults ? "Персонажів не знайдено." : ""} />
        <div className="card-grid">
          {characters.map((character) => (
            <CharacterCard
              key={character.id}
              character={character}
              isFavorite={favorites.some((item) => item.id === character.id)}
              onFavorite={onFavorite}
              onOpen={onOpen}
            />
          ))}
        </div>
        {!loading && !error && characters.length > 0 && (
          <Pagination page={page} pages={pages} onPageChange={setPage} />
        )}
      </section>

      <section className="content-section fan-section">
        <h2>Мої фан-персонажі</h2>
        {visibleFanCharacters.length === 0 ? (
          <p className="message">Ви ще не створили фан-персонажів або за фільтрами нічого не знайдено.</p>
        ) : (
          <div className="card-grid">
            {visibleFanCharacters.map((character) => (
              <CharacterCard
                key={character.id}
                character={character}
                isFavorite={favorites.some((item) => item.id === character.id)}
                onFavorite={onFavorite}
                onOpen={onOpen}
                onDelete={onDeleteFan}
              />
            ))}
          </div>
        )}
      </section>

      <FanCharacterForm onAdd={onAddFan} />
    </div>
  );
};
