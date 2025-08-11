async function openLibraryPaged(query = "harry potter", minResults = 200) {
  const byAuthor = Object.create(null);
  const byDecade = Object.create(null);
  let total = 0;

  const limit = 50;
  const maxPages = 5;

  if (typeof query !== "string" || !query.trim()) {
    throw new Error("query must be a non-empty string");
  }
  minResults = Math.max(1, Math.floor(minResults));

  for (let page = 1; page <= maxPages && total < minResults; page++) {
    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=${limit}&page=${page}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status} on page ${page}`);
    const data = await res.json();

    const docs = Array.isArray(data.docs) ? data.docs : [];

    for (const doc of docs) {
      if (Array.isArray(doc.author_name)) {
        for (const name of doc.author_name) {
          byAuthor[name] = (byAuthor[name] || 0) + 1;
        }
      }

      const year = doc.first_publish_year;
      if (Number.isFinite(year)) {
        const decade = Math.floor(year / 10) * 10 + "s";
        byDecade[decade] = (byDecade[decade] || 0) + 1;
      }
    }

    total += docs.length;

    if (docs.length < limit) break;
  }

  return { byAuthor, byDecade, total };
}

openLibraryPaged("harry potter", 200).then(console.log);
