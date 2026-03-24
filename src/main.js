// src/main.js
//
// Entry point. This file wires together data, map, and UI modules.
// It should read like a table of contents — logic lives in the modules below.
//
// Pattern: fetch data → initialize map → bind UI events

import './style.css'
import { loadFeatures } from './data/loader.js'
import { initMap, renderFeatures } from './map/index.js'
import { initControls } from './ui/controls.js'

async function main() {
  // 1. Set up the map (needs a DOM element to mount into)
  const map = initMap('map')

  // 2. Fetch data — all network calls live in src/data/
  try {
    const features = await loadFeatures()

    // 3. Render to map
    renderFeatures(map, features)

    // 4. Wire up UI controls — pass callbacks, not the map object directly
    initControls({
      onFilter: (filtered) => renderFeatures(map, filtered),
      allFeatures: features,
    })

  } catch (err) {
    // Handle gracefully — show an error in the UI, not just console.error
    console.error('Failed to load data:', err)
    document.getElementById('app').innerHTML =
      `<p class="error">Could not load data. Check the console for details.</p>`
  }
}

main()
