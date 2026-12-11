window.FavoritesPage = function FavoritesPage({ favorites, onFavorite, onOpen }) {
  return (
    <div>
      <section className="page-heading">
        <h1>Обрані персонажі</h1>
        <p>Тут зберігаються персонажі, яких ви додали до обраного.</p>
      </section>

      {favorites.length === 0 ? (
        <p className="message">Поки що немає обраних персонажів. Додайте їх на сторінці персонажів.</p>
      ) : (
        <div className="card-grid">
          {favorites.map((character) => (
            <CharacterCard
              key={character.id}
              character={character}
              isFavorite={true}
              onFavorite={onFavorite}
              onOpen={onOpen}
            />
          ))}
        </div>
      )}
    </div>
  );
};
