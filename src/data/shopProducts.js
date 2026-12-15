// ---------- SHOP DATA ----------
// To add a product: add one line  ["Product name", price]  inside a category.
// To add a category: copy one make(...) block and change the id, name and icon.
// NOTE: names and prices below are SAMPLE data. Replace them with your real ones.

let nextId = 1001; // starts at 1001 so it never clashes with your API product ids

function make(id, name, icon, list) {
  return {
    id,
    name,
    icon,
    items: list.map(([itemName, price]) => ({ id: nextId++, name: itemName, price })),
  };
}

export const shopCategories = [
  make("phones", "Phones & Tablets", "📱", [
    ["Smartphone 6.5 inch 128GB", 145000],
    ["Budget Smartphone 64GB", 78000],
    ["Flagship Smartphone 256GB", 650000],
    ["Android Tablet 10 inch", 120000],
    ["Wireless Earbuds", 18500],
    ["Power Bank 20000mAh", 16500],
    ["Fast Phone Charger 33W", 7500],
    ["Phone Case and Screen Guard", 4500],
  ]),

  make("laptops", "Laptops & Computers", "💻", [
    ["Laptop 15.6 inch Core i5 8GB", 420000],
    ["Laptop 14 inch Core i3 4GB", 285000],
    ["Gaming Laptop 16GB RTX", 950000],
    ["Business Laptop Core i7 16GB", 720000],
    ["Desktop Computer Set", 310000],
    ["Wireless Mouse", 6500],
    ["Laptop Backpack", 15000],
    ["External Hard Drive 1TB", 48000],
  ]),

  make("refrigerators", "Refrigerators & Freezers", "🧊", [
    ["Double Door Refrigerator 350L", 620000],
    ["Single Door Refrigerator 150L", 245000],
    ["Chest Freezer 250L", 340000],
    ["Mini Fridge 90L", 155000],
    ["Upright Freezer 4-Drawer", 380000],
    ["Side-by-Side Refrigerator 500L", 1250000],
    ["Bottle Cooler Display Fridge", 720000],
    ["Water Dispenser Hot and Cold", 95000],
  ]),

  make("fans", "Fans & Cooling", "🌀", [
    ["Standing Fan 18 inch", 32000],
    ["Rechargeable Standing Fan", 58000],
    ["Table Fan 16 inch", 19000],
    ["Ceiling Fan 56 inch", 42000],
    ["Wall Fan 18 inch", 28000],
    ["Air Cooler", 85000],
    ["Split Air Conditioner 1.5HP", 420000],
    ["Rechargeable Mini Fan", 6500],
  ]),

  make("kitchen", "Kitchen Appliances", "🍳", [
    ["Electric Kettle 2L", 18500],
    ["Blender 1.5L", 32000],
    ["Microwave Oven 25L", 98000],
    ["Air Fryer 5L", 65000],
    ["Rice Cooker 1.8L", 34000],
    ["Toaster 2-Slice", 17500],
    ["Juice Extractor", 48000],
    ["Electric Pressure Cooker", 72000],
  ]),

  make("gas", "Gas & Cookers", "🔥", [
    ["4-Burner Gas Cooker with Oven", 295000],
    ["Table Top Gas Cooker 2-Burner", 38000],
    ["Gas Cylinder 12.5kg Empty", 42000],
    ["Gas Regulator and Hose Set", 8500],
    ["Gas Leak Detector", 14000],
    ["Gas Burner Stand", 12000],
    ["Gas Lighter", 1500],
    ["Built-in Gas Hob 4-Burner", 185000],
  ]),

  make("tv", "TVs & Audio", "📺", [
    ["Smart TV 43 inch", 295000],
    ["Smart TV 55 inch", 480000],
    ["LED TV 32 inch", 145000],
    ["Soundbar with Subwoofer", 85000],
    ["Home Theatre System 5.1", 165000],
    ["Bluetooth Speaker", 22000],
    ["TV Wall Bracket", 9500],
    ["Satellite Decoder and Dish Kit", 38000],
  ]),

  make("power", "Power & Solar", "⚡", [
    ["Inverter 1.5KVA", 185000],
    ["Inverter Battery 200Ah", 260000],
    ["Solar Panel 200W", 95000],
    ["Petrol Generator 3.5KVA", 340000],
    ["Automatic Voltage Stabilizer", 45000],
    ["Rechargeable Lantern", 12500],
    ["Extension Socket 6-Way", 6500],
    ["Solar Charge Controller 60A", 38000],
  ]),
];