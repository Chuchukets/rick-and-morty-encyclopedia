window.FanCharacterForm = function FanCharacterForm({ onAdd }) {
  const [name, setName] = React.useState("");
  const [status, setStatus] = React.useState("Alive");
  const [species, setSpecies] = React.useState("");
  const [location, setLocation] = React.useState("");
  const [error, setError] = React.useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim() || !species.trim() || !location.trim() || !status) {
      setError("Заповніть усі поля форми.");
      return;
    }

    const newCharacter = {
      id: "fan-" + Date.now(),
      name: name.trim(),
      status: status,
      species: species.trim(),
      gender: "Unknown",
      image: "",
      origin: { name: "Власний персонаж" },
      location: { name: location.trim() },
      episode: [],
      isFan: true
    };

    onAdd(newCharacter);
    setName("");
    setStatus("Alive");
    setSpecies("");
    setLocation("");
    setError("");
  }

  return (
    <section className="form-section">
      <h2>Створити фан-персонажа</h2>
      <p className="section-description">Додайте власного героя до енциклопедії.</p>

      <form className="fan-form" onSubmit={handleSubmit}>
        <label>
          Ім'я
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Наприклад, Space Jerry" />
        </label>

        <label>
          Статус
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="Alive">Alive</option>
            <option value="Dead">Dead</option>
            <option value="unknown">Unknown</option>
          </select>
        </label>

        <label>
          Вид
          <input value={species} onChange={(event) => setSpecies(event.target.value)} placeholder="Наприклад, Alien" />
        </label>

        <label>
          Локація
          <input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Наприклад, Земля" />
        </label>

        <div className="form-bottom">
          <button className="primary-button" type="submit">Додати персонажа</button>
          {error && <span className="form-error">{error}</span>}
        </div>
      </form>
    </section>
  );
};
