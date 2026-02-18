/**
 * Where Is J — static site with client-side fetch to city government API.
 * Replace API_BASE with your actual API base URL when implementing.
 */

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? ''

function render(root: HTMLElement, html: string): void {
  root.innerHTML = html
}

async function fetchFromApi<T>(path: string): Promise<T> {
  const url = API_BASE ? `${API_BASE.replace(/\/$/, '')}/${path.replace(/^\//, '')}` : path
  const res = await fetch(url)
  if (!res.ok) throw new Error(`API error: ${res.status}`)
  return res.json() as Promise<T>
}

const app = document.querySelector<HTMLDivElement>('#app')
if (!app) throw new Error('#app not found')

// Placeholder: replace with real API call and UI when implementing
render(app, '<h1>Where Is J</h1><p>Static site ready. Client-side API fetch pattern is in <code>src/main.ts</code>.</p>')

// Example: when you have the government API URL, call it from the client:
// const data = await fetchFromApi<YourType>('your/endpoint')
// render(app, yourTemplate(data))
