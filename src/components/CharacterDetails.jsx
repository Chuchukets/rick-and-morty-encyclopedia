window.CharacterDetails = function CharacterDetails({ character, onBack, isFavorite, onFavorite }) {
  const [episodes, setEpisodes] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    let isStale = false;

    if (character.isFan) {
      setEpisodes([]);
      setLoading(false);
      return () => {
        isStale = true;
      };
    }

    const episodeIds = (character.episode || []).map((url) => Number(url.split("/").pop()));

    if (episodeIds.length === 0) {
      setEpisodes([]);
      setLoading(false);
      return () => {
        isStale = true;
      };
    }

    setLoading(true);
    setError("");

    RMApi.getEpisodesByIds(episodeIds)
      .then((data) => {
        if (!isStale) setEpisodes(data);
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
  }, [character.id]);

  return (
    <section className="details-page">
      <button className="back-button" onClick={onBack}>← Назад</button>

      <div className="details-card">
        {character.image ? (
          <img className="details-image" src={character.image} alt={character.name} />
        ) : (
          <div className="details-placeholder">{character.name.charAt(0)}</div>
        )}

        <div className="details-info">
          <div className="details-heading">
            <h1>{character.name}</h1>
            <button className="text-button" onClick={() => onFavorite(character)}>
              {isFavorite ? "♥ В обраному" : "♡ До обраного"}
            </button>
          </div>
          {character.isFan && <p className="fan-label">Власний фан-персонаж</p>}
          <p><strong>Статус:</strong> {character.status}</p>
          <p><strong>Вид:</strong> {character.species}</p>
          <p><strong>Стать:</strong> {character.gender || "Unknown"}</p>
          <p><strong>Походження:</strong> {character.origin ? character.origin.name : "Невідомо"}</p>
          <p><strong>Локація:</strong> {character.location ? character.location.name : "Невідомо"}</p>
        </div>
      </div>

      <section className="episode-list-section">
        <h2>Епізоди</h2>
        {character.isFan ? (
          <p className="message">Для власних фан-персонажів епізоди не вказані.</p>
        ) : (
          <>
            <StateMessage loading={loading} error={error} />
            {!loading && !error && episodes.length === 0 && <p className="message">Немає інформації про епізоди.</p>}
            <div className="episode-tags">
              {episodes.map((episode) => (
                <span key={episode.id}>{episode.episode} — {episode.name}</span>
              ))}
            </div>
          </>
        )}
      </section>
    </section>
  );
};
