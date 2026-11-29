const apiKey = process.env.GOOGLE_PLACES_API_KEY;

// Edit this list: id (slug, used in URLs/keys), query (what to search), category
const entries = [
  { id: 'jose-rizal-park', query: 'Jose Rizal Park, Seattle', category: 'viewpoint' },
  { id: 'el-centro-de-la-raza', query: 'El Centro de la Raza, Seattle', category: 'historic' },
  { id: 'kubota-garden', query: 'Kubota Garden, Seattle', category: 'park' },
  { id: 'camp-long', query: 'Camp Long, Seattle', category: 'park' },
  { id: 'luna-park', query: 'Luna Park ruins, West Seattle', category: 'landmark' },
  { id: 'hiawatha-park', query: 'Hiawatha Park, Seattle', category: 'park' },
  { id: 'laurelhurst-park', query: 'Laurelhurst Park, Seattle', category: 'park' },
  { id: 'maple-leaf-reservoir-park', query: 'Maple Leaf Reservoir Park, Seattle', category: 'park' },
  { id: 'northgate-mall', query: 'Northgate Mall, Seattle', category: 'landmark' },
  { id: 'south-park-bridge', query: 'South Park Bridge, Seattle', category: 'landmark' },
  { id: 'genesee-park', query: 'Genesee Park, Seattle', category: 'park' },
  { id: 'commodore-park', query: 'Commodore Park, Seattle', category: 'park' },
];

function slugEscape(str) {
  return str.replace(/'/g, "\\'");
}

const results = [];

for (const entry of entries) {
  const response = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'places.displayName,places.formattedAddress,places.location,places.editorialSummary',
    },
    body: JSON.stringify({ textQuery: entry.query }),
  });
  const data = await response.json();
  const place = data.places?.[0];

  if (!place) {
    console.log(`NO RESULT for ${entry.query}`);
    continue;
  }
  if (!place.editorialSummary?.text) {
    console.log(`NO DESCRIPTION for ${entry.query} — you'll need to write this one by hand`);
  }

  results.push({
    id: entry.id,
    name: place.displayName?.text ?? entry.query,
    category: entry.category,
    lat: place.location?.latitude,
    lng: place.location?.longitude,
    address: place.formattedAddress ?? '',
    description: place.editorialSummary?.text ?? '',
  });

  // Be polite to the API — small delay between requests
  await new Promise((r) => setTimeout(r, 200));
}

const fileContents = `import type { Landmark } from './landmarks';

export const generatedLandmarks: Landmark[] = [
${results
  .map(
    (r) => `  {
    id: '${r.id}',
    name: '${slugEscape(r.name)}',
    category: '${r.category}',
    coordinates: { lat: ${r.lat}, lng: ${r.lng} },
    address: '${slugEscape(r.address)}',
    description:
      '${slugEscape(r.description)}',
  },`
  )
  .join('\n')}
];
`;

const fs = await import('fs');
fs.writeFileSync('src/data/landmarks-generated.ts', fileContents);
console.log(`\nWrote ${results.length} landmarks to src/data/landmarks-generated.ts`);
