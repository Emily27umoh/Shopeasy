// Vite finds every picture inside src/assets/shop for us.
const files = import.meta.glob("../assets/shop/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});

// Turns "Electric Kettle 2L" into "electric-kettle-2l"
export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Build a list like { "electric-kettle-2l": "/assets/electric-kettle-2l-abc.jpg" }
const images = {};
for (const path in files) {
  const fileName = path.split("/").pop().replace(/\.[^.]+$/, "").toLowerCase();
  images[fileName] = files[path];
}

// Returns the picture for a product, or null if you haven't added one yet
export function getShopImage(productName) {
  return images[slugify(productName)] || null;
}

// A simple peach picture with the category emoji, used when there is no photo
export function placeholderImage(icon) {
  const svg =
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>" +
    "<rect width='100' height='100' fill='#FFE8D6'/>" +
    `<text x='50' y='64' font-size='46' text-anchor='middle'>${icon}</text>` +
    "</svg>";
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}