// src/utils/geo.js
//
// Pure utility functions — no side effects, no network calls, no DOM touches.
// Inputs in, outputs out. Easy to test, easy to reuse across modules.
//
// Python equivalent: standalone helper functions you'd put in a utils.py

// Extract the bounding box from a features array.
// Returns [minLng, minLat, maxLng, maxLat] — same format as Turf.js bbox.
export function getBbox(features) {
  let minLng = Infinity, minLat = Infinity
  let maxLng = -Infinity, maxLat = -Infinity

  for (const feature of features) {
    const coords = flattenCoords(feature.geometry)
    for (const [lng, lat] of coords) {
      if (lng < minLng) minLng = lng
      if (lat < minLat) minLat = lat
      if (lng > maxLng) maxLng = lng
      if (lat > maxLat) maxLat = lat
    }
  }

  return [minLng, minLat, maxLng, maxLat]
}

// Flatten any GeoJSON geometry into a flat array of [lng, lat] pairs.
// Handles Point, LineString, Polygon, and Multi* variants.
export function flattenCoords(geometry) {
  if (!geometry) return []

  switch (geometry.type) {
    case 'Point':
      return [geometry.coordinates]
    case 'LineString':
    case 'MultiPoint':
      return geometry.coordinates
    case 'Polygon':
    case 'MultiLineString':
      return geometry.coordinates.flat(1)
    case 'MultiPolygon':
      return geometry.coordinates.flat(2)
    default:
      return []
  }
}

// Convert decimal degrees to a degrees/minutes/seconds string.
// Useful for display in popups. axis is 'lat' or 'lng'.
export function toDMS(decimal, axis) {
  const abs = Math.abs(decimal)
  const deg = Math.floor(abs)
  const min = Math.floor((abs - deg) * 60)
  const sec = ((abs - deg - min / 60) * 3600).toFixed(1)

  const dir = axis === 'lat'
    ? decimal >= 0 ? 'N' : 'S'
    : decimal >= 0 ? 'E' : 'W'

  return `${deg}° ${min}' ${sec}" ${dir}`
}
