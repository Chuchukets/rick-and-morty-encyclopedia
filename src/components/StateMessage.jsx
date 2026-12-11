window.StateMessage = function StateMessage({ loading, error, emptyMessage }) {
  if (loading) {
    return <p className="message">Завантаження...</p>;
  }

  if (error) {
    return <p className="message error-message">{error}</p>;
  }

  if (emptyMessage) {
    return <p className="message">{emptyMessage}</p>;
  }

  return null;
};
