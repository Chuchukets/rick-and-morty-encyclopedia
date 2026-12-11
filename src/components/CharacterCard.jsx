window.CharacterCard = function CharacterCard({ character, isFavorite, onFavorite, onOpen, onDelete }) {
  const statusClass = character.status
    ? character.status.toLowerCase()
    : "unknown";

  return (
    <article className="character-card">
      <button className="character-main" onClick={() => onOpen(character)}>
        {character.image ? (
          <img className="character-image" src={character.image} alt={character.name} loading="lazy" />
        ) : (
          <div className="character-placeholder">{character.name.charAt(0)}</div>
        )}
        <div className="character-info">
          <h3>{character.name}</h3>
          <p><span className={"status-dot " + statusClass}></span>{character.status || "Unknown"} — {character.species}</p>
          <p className="small-info">Локація: {character.location ? character.location.name : "Невідома"}</p>
        </div>
      </button>

      {(onFavorite || onDelete) && (
        <div className="character-actions">
          {onFavorite && (
            <button className="text-button" onClick={() => onFavorite(character)}>
              {isFavorite ? "♥ В обраному" : "♡ До обраного"}
            </button>
          )}
          {onDelete && (
            <button className="text-button delete-button" onClick={() => onDelete(character.id)}>
              Видалити
            </button>
          )}
        </div>
      )}
    </article>
  );
};
