// Free, key-less search: Wikipedia summary + external Google/Maps links.

const WIKI_API = "https://en.wikipedia.org";

export const searchLinks = (query) => {
  const q = encodeURIComponent(query);
  return {
    google: `https://www.google.com/search?q=${q}`,
    maps: `https://www.google.com/maps/search/${q}`,
  };
};

/** Returns { title, extract, thumbnail, url } or null when nothing is found. */
export async function searchWikipedia(query) {
  const params = new URLSearchParams({
    action: "opensearch",
    search: query,
    limit: "1",
    namespace: "0",
    format: "json",
    origin: "*",
  });
  const found = await fetch(`${WIKI_API}/w/api.php?${params}`).then((r) => r.json());
  const title = found?.[1]?.[0];
  if (!title) return null;

  const summary = await fetch(
    `${WIKI_API}/api/rest_v1/page/summary/${encodeURIComponent(title)}`
  ).then((r) => (r.ok ? r.json() : null));
  if (!summary) return null;

  return {
    title: summary.title,
    extract: summary.extract,
    thumbnail: summary.thumbnail?.source || null,
    url: summary.content_urls?.desktop?.page || `${WIKI_API}/wiki/${encodeURIComponent(title)}`,
  };
}
