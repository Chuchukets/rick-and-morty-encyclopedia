(function () {
  const API_URL = "https://rickandmortyapi.com/api";

  function request(url) {
    return fetch(API_URL + url).then((response) => {
      if (response.status === 404) {
        return null;
      }

      if (!response.ok) {
        throw new Error("Не вдалося отримати дані з API.");
      }

      return response.json();
    });
  }

  function getCharacters(filters) {
    const params = new URLSearchParams();
    params.set("page", filters.page || 1);

    if (filters.name) params.set("name", filters.name);
    if (filters.status) params.set("status", filters.status);
    if (filters.species) params.set("species", filters.species);
    if (filters.gender) params.set("gender", filters.gender);

    return request("/character?" + params.toString()).then((data) => {
      return data || { info: { pages: 0 }, results: [] };
    });
  }

  function getLocations(page) {
    return request("/location?page=" + page).then((data) => {
      return data || { info: { pages: 0 }, results: [] };
    });
  }

  function getEpisodes(page) {
    return request("/episode?page=" + page).then((data) => {
      return data || { info: { pages: 0 }, results: [] };
    });
  }

  function getCharactersByIds(ids) {
    if (ids.length === 0) return Promise.resolve([]);

    return request("/character/" + ids.join(",")).then((data) => {
      if (!data) return [];
      return Array.isArray(data) ? data : [data];
    });
  }

  function getEpisodesByIds(ids) {
    if (ids.length === 0) return Promise.resolve([]);

    return request("/episode/" + ids.join(",")).then((data) => {
      if (!data) return [];
      return Array.isArray(data) ? data : [data];
    });
  }

  window.RMApi = {
    getCharacters: getCharacters,
    getLocations: getLocations,
    getEpisodes: getEpisodes,
    getCharactersByIds: getCharactersByIds,
    getEpisodesByIds: getEpisodesByIds
  };
})();
