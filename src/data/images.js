// Vite finds EVERY file inside src/assets/blog for us.
const files = import.meta.glob('../assets/blog/*', {
  eager: true,
  import: 'default',
})

// Turns 'blog/blog-1', 'blog-1.jpg' or '../assets/blog/Blog-1.PNG'
// into just 'blog-1', so small differences do not matter.
function cleanName(text) {
  return text
    .split('/')
    .pop()
    .replace(/(\.[a-z0-9]+)+$/i, '')
    .toLowerCase()
}

// Lookup table: 'blog-1' -> the picture's address
const images = {}
for (const path in files) {
  images[cleanName(path)] = files[path]
}

if (Object.keys(images).length === 0) {
  console.warn(
    'No pictures found. Put your images inside src/assets/blog (not in public).'
  )
}

// A green picture that shows when an image is missing
const PLACEHOLDER =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400">' +
      '<rect width="600" height="400" fill="#15803d"/>' +
      '<text x="300" y="210" font-size="40" text-anchor="middle" fill="white" font-family="Arial">ShopEasy</text>' +
      '</svg>'
  )

// Give it a name like 'blog-1' and it gives back the picture's address.
export function getImage(name) {
  const found = images[cleanName(name)]
  if (!found) {
    console.warn(
      'Blog image not found:',
      name,
      '| Images I can see:',
      Object.keys(images)
    )
    return PLACEHOLDER
  }
  return found
}