async function countriesInsights(currencyCode = "INR") {
  const res = await fetch("https://restcountries.com/v3.1/independent?status=true");
  const data = await res.json();

  const byRegion = {};
  const densityData = [];
  const languageMap = {};
  const byCurrency = [];
  let worldPopulation = 0;

  for (const country of data) {
    const name = country.name?.common || "Unknown";
    const region = country.region || "Unknown";
    const population = country.population || 0;
    const area = country.area || 0;
    const languages = country.languages || {};
    const currencies = country.currencies || {};

    worldPopulation += population;

    if (!byRegion[region]) {
      byRegion[region] = { countries: 0, population: 0, pctOfWorld: 0 };
    }

    byRegion[region].countries++;
    byRegion[region].population += population;

    if (area > 0) {
      densityData.push({ name, density: population / area });
    }

    for (const langCode in languages) {
      const lang = languages[langCode];
      languageMap[lang] = (languageMap[lang] || 0) + 1;
    }

    if (currencyCode in currencies) {
      byCurrency.push({ name, population });
    }
  }

  for (const region in byRegion) {
    byRegion[region].pctOfWorld = Number(
      ((byRegion[region].population / worldPopulation) * 100).toFixed(2)
    );
  }

  const densityTop10 = densityData
    .sort((a, b) => b.density - a.density)
    .slice(0, 10)
    .map(obj => ({
      name: obj.name,
      density: Number(obj.density.toFixed(2)),
    }));

  const languageTop10 = Object.entries(languageMap)
    .map(([language, count]) => ({ language, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  const byCurrencySorted = byCurrency.sort((a, b) => b.population - a.population);

  return {
    byRegion,
    densityTop10,
    languageTop10,
    byCurrency: byCurrencySorted,
  };
}

countriesInsights("INR").then(console.log);
