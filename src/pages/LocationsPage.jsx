window.LocationsPage = function LocationsPage({ onOpenCharacter }) {
  const [locations, setLocations] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [pages, setPages] = React.useState(1);
  const [selectedLocation, setSelectedLocation] = React.useState(null);
  const [residents, setResidents] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [residentsLoading, setResidentsLoading] = React.useState(false);
  const [residentsError, setResidentsError] = React.useState("");

  React.useEffect(() => {
    let isStale = false;
    setLoading(true);
    setError("");

    RMApi.getLocations(page)
      .then((data) => {
        if (!isStale) {
          setLocations(data.results);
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

    if (!selectedLocation) {
      setResidents([]);
      return () => {
        isStale = true;
      };
    }

    const residentIds = selectedLocation.residents.map((url) => Number(url.split("/").pop()));
    setResidentsLoading(true);
    setResidentsError("");

    RMApi.getCharactersByIds(residentIds)
      .then((data) => {
        if (!isStale) setResidents(data);
      })
      .catch((requestError) => {
        if (!isStale) setResidentsError(requestError.message);
      })
      .finally(() => {
        if (!isStale) setResidentsLoading(false);
      });

    return () => {
      isStale = true;
    };
  }, [selectedLocation && selectedLocation.id]);

  function changePage(newPage) {
    setSelectedLocation(null);
    setPage(newPage);
  }

  return (
    <div>
      <section className="page-heading">
        <h1>Локації</h1>
        <p>Місця та виміри, які з'являються у всесвіті Rick and Morty.</p>
      </section>

      <StateMessage loading={loading} error={error} emptyMessage={!loading && locations.length === 0 ? "Локацій не знайдено." : ""} />

      <div className="simple-list">
        {locations.map((location) => (
          <article className="simple-card" key={location.id}>
            <div>
              <h3>{location.name}</h3>
              <p>{location.type} · {location.dimension}</p>
              <p className="small-info">Мешканців: {location.residents.length}</p>
            </div>
            <button
              className="secondary-button"
              onClick={() => setSelectedLocation(selectedLocation && selectedLocation.id === location.id ? null : location)}
            >
              {selectedLocation && selectedLocation.id === location.id ? "Закрити" : "Показати мешканців"}
            </button>
          </article>
        ))}
      </div>

      <Pagination page={page} pages={pages} onPageChange={changePage} />

      {selectedLocation && (
        <section className="expanded-section">
          <h2>Мешканці: {selectedLocation.name}</h2>
          <StateMessage loading={residentsLoading} error={residentsError} emptyMessage={!residentsLoading && residents.length === 0 ? "У цій локації немає мешканців." : ""} />
          <div className="card-grid">
            {residents.map((character) => (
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
