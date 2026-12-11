window.EpisodesPage = function EpisodesPage({ onOpenCharacter }) {
  const [episodes, setEpisodes] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [pages, setPages] = React.useState(1);
  const [selectedEpisode, setSelectedEpisode] = React.useState(null);
  const [characters, setCharacters] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [charactersLoading, setCharactersLoading] = React.useState(false);
  const [charactersError, setCharactersError] = React.useState("");

  React.useEffect(() => {
    let isStale = false;
    setLoading(true);
    setError("");

    RMApi.getEpisodes(page)
      .then((data) => {
        if (!isStale) {
          setEpisodes(data.results);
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
  }, [page]);

  React.useEffect(() => {
    let isStale = false;

    if (!selectedEpisode) {
      setCharacters([]);
      return () => {
        isStale = true;
      };
    }

    const characterIds = selectedEpisode.characters.map((url) => Number(url.split("/").pop()));
    setCharactersLoading(true);
    setCharactersError("");

    RMApi.getCharactersByIds(characterIds)
      .then((data) => {
        if (!isStale) setCharacters(data);
      })
      .catch((requestError) => {
        if (!isStale) setCharactersError(requestError.message);
      })
      .finally(() => {
        if (!isStale) setCharactersLoading(false);
      });

    return () => {
      isStale = true;
    };
  }, [selectedEpisode && selectedEpisode.id]);

  function changePage(newPage) {
    setSelectedEpisode(null);
    setPage(newPage);
  }

  return (
    <div>
      <section className="page-heading">
        <h1>Епізоди</h1>
        <p>Список серій мультсеріалу та персонажів, які в них з'являються.</p>
      </section>

      <StateMessage loading={loading} error={error} emptyMessage={!loading && episodes.length === 0 ? "Епізодів не знайдено." : ""} />

      <div className="simple-list">
        {episodes.map((episode) => (
          <article className="simple-card" key={episode.id}>
            <div>
              <h3>{episode.name}</h3>
              <p>{episode.episode} · {episode.air_date}</p>
            </div>
            <button
              className="secondary-button"
              onClick={() => setSelectedEpisode(selectedEpisode && selectedEpisode.id === episode.id ? null : episode)}
            >
              {selectedEpisode && selectedEpisode.id === episode.id ? "Закрити" : "Персонажі"}
            </button>
          </article>
        ))}
      </div>

      <Pagination page={page} pages={pages} onPageChange={changePage} />

      {selectedEpisode && (
        <section className="expanded-section">
          <h2>Персонажі епізоду: {selectedEpisode.name}</h2>
          <StateMessage loading={charactersLoading} error={charactersError} emptyMessage={!charactersLoading && characters.length === 0 ? "Персонажів не знайдено." : ""} />
          <div className="card-grid">
            {characters.map((character) => (
              <CharacterCard
                key={character.id}
                character={character}
                onOpen={onOpenCharacter}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
