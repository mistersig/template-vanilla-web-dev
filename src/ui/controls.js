// src/ui/controls.js
//
// DOM manipulation and event handling. This module bridges user actions
// (checkbox changes, search input, button clicks) to data and map functions
// via the callbacks passed in from main.js.
//
// Keeping UI wiring here — rather than in main.js or the map module —
// means each module stays focused on one thing.

// options.onFilter     — callback, called with the filtered features array whenever the UI changes
// options.allFeatures  — the full dataset to filter against
export function initControls({ onFilter, allFeatures }) {
  const sidebar = document.getElementById('sidebar')
  if (!sidebar) return

  sidebar.innerHTML = `
    <h2>Filters</h2>

    <label for="search">Search</label>
    <input
      id="search"
      type="text"
      placeholder="Filter by name..."
      autocomplete="off"
    />

    <div id="stats">
      <span id="feature-count">${allFeatures.length}</span> features
    </div>
  `

  const searchInput = document.getElementById('search')
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase()

    const filtered = query
      ? allFeatures.filter(f => {
          // Adjust `f.properties.name` to whatever property you're filtering on
          const name = f.properties?.name?.toLowerCase() ?? ''
          return name.includes(query)
        })
      : allFeatures

    document.getElementById('feature-count').textContent = filtered.length

    // Trigger re-render in map module (via callback from main.js)
    onFilter(filtered)
  })
}

// Call setLoading(true) before a fetch, setLoading(false) when it resolves.
// Adds a CSS class that dims the UI and blocks pointer events.
export function setLoading(isLoading) {
  document.getElementById('app')?.classList.toggle('loading', isLoading)
}
