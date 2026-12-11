(function () {
  function loadData(key, defaultValue) {
    const savedData = localStorage.getItem(key);

    if (!savedData) return defaultValue;

    try {
      return JSON.parse(savedData);
    } catch (error) {
      return defaultValue;
    }
  }

  function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  window.RMStorage = {
    load: loadData,
    save: saveData
  };
})();
