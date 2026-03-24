// src/map/index.js
//
// Map initialization and rendering. This module knows about the map library
// (Leaflet here) but not about fetch, the DOM outside the map container,
// or UI state.
//
// Swap out Leaflet for ArcGIS JS / D3 / Mapbox GL — the pattern stays the same.

// Uncomment when you install Leaflet:
// import L from 'leaflet'
// import 'leaflet/dist/leaflet.css'

// Create and return a Leaflet map mounted in the given container element.
export function initMap(containerId) {
  // Example Leaflet setup — uncomment after `npm install leaflet`
  //
  // const map = L.map(containerId).setView([41.85, -87.65], 10) // Chicago
  //
  // L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  //   attribution: '© OpenStreetMap contributors',
  // }).addTo(map)
  //
  // return map

  // Placeholder until you install a map library:
  console.log(`initMap: mount point is #${containerId}`)
  return {}
}

// Render a features array onto the map.
// Called on initial load and again whenever the UI filters the data.
export function renderFeatures(map, features) {
  // Example: clear existing layers and re-render filtered set
  //
  // map.eachLayer(layer => {
  //   if (layer instanceof L.GeoJSON) map.removeLayer(layer)
  // })
  //
  // L.geoJSON({ type: 'FeatureCollection', features }).addTo(map)

  console.log(`renderFeatures: ${features.length} features`)
}
