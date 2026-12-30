/** The season's photographs, January first. The same ones are printed on the pages, there in full. */
export const SCENES = Object.entries(import.meta.glob<string>('../assets/heads/*.webp', { eager: true, query: '?url', import: 'default' })).sort(([a], [b]) => a.localeCompare(b)).map(([, url]) => url);
