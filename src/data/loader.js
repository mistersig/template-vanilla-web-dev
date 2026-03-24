// src/data/loader.js
//
// All network calls live here. Functions return data — they never touch the DOM
// or the map. Errors bubble up to main.js to handle in the UI.
//
// Python equivalent: the script that calls requests.get() and returns parsed data

// Fetch a GeoJSON file and return its features array.
// Swap the URL for any public endpoint: Census, Chicago Data Portal, USGS, etc.
export async function loadFeatures(url = '/data/features.geojson') {
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`Fetch failed: ${response.status} ${response.statusText}`)
  }

  const geojson = await response.json()
  return geojson.features
}

// Load multiple datasets in parallel.
// Python equivalent: asyncio.gather(a, b) — or Promise.all([a, b]) in JS
export async function loadMultiple(urls) {
  const results = await Promise.all(urls.map(url => loadFeatures(url)))
  return results
}
