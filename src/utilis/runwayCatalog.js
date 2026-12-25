export const ASSETS = "https://reel-ref-try-the-look.vercel.app/assets";

export const RUNWAY_ITEMS = [
  {
    id: "tatum-5-orbit-copy",
    name: "Air Jordan 12 Retro",
    vendor: "Nikey | Password: 1",
    category: "Shoes",
    price: 149,
    image: `${ASSETS}/source-tatum-5-orbit-copy.webp`,
    legend: "Shoe size",
    sizes: ["40", "41", "42", "43", "44", "45", "46"],
    description:
      "Low-top silhouette in light grey and cream with a dark-brown swoosh and subtle pink accents.",
  },
  {
    id: "tshirt",
    name: "Tshirt",
    vendor: "Nike",
    category: "Apparel",
    price: 199,
    image: `${ASSETS}/source-tshirt.webp`,
    legend: "Size",
    sizes: ["S", "L", "M", "XL"],
    description:
      "Black jersey tee with a contrast rib collar and gothic chest graphic from the curated runway edit.",
  },
  {
    id: "sweatshirt",
    name: "Sweatshirt",
    vendor: "Nike",
    category: "Apparel",
    price: 199,
    image: `${ASSETS}/source-sweatshirt.webp`,
    legend: "Size",
    sizes: ["S", "L", "M", "XL"],
    description:
      "Beige crew-neck sweatshirt with a relaxed drape and minimal chest print.",
  },
  {
    id: "tatum-5-orbit",
    name: "Tatum 5 Orbit",
    vendor: "Nikey | Password: 1",
    category: "Shoes",
    price: 149,
    image: `${ASSETS}/source-tatum-5-orbit.webp`,
    legend: "Shoe size",
    sizes: ["40", "41", "42", "43", "44", "45", "46"],
    description:
      "White leather court sneaker with black collar, grey elephant print panels, and red accents.",
  },
  {
    id: "hoodie-black",
    name: "Hoodie Black",
    vendor: "Nike",
    category: "Hoodies",
    price: 199,
    image: `${ASSETS}/source-hoodie-black.webp`,
    legend: "Size",
    sizes: ["S", "L", "M", "XL"],
    description:
      "Heavyweight black fleece hoodie featuring a muted grey star graphic.",
  },
  {
    id: "sweatshirt-plus",
    name: "Sweatshirt Plus",
    vendor: "Nike",
    category: "Hoodies",
    price: 199,
    image: `${ASSETS}/source-sweatshirt-plus.webp`,
    legend: "Size",
    sizes: ["S", "L", "M", "XL"],
    description:
      "Bottle-green varsity hoodie finished with cream front lettering.",
  },
  {
    id: "hoodie",
    name: "Hoodie",
    vendor: "Nike",
    category: "Hoodies",
    price: 199,
    image: `${ASSETS}/source-hoodie.webp`,
    legend: "Size",
    sizes: ["S", "L", "M", "XL"],
    description:
      "Heather-grey pullover hoodie with bold monochrome front print.",
  },
  {
    id: "air-jordan-12-retro-copy",
    name: "Luka 5",
    vendor: "Nikey | Password: 1",
    category: "Shoes",
    price: 149,
    image: `${ASSETS}/source-air-jordan-12-retro-copy.webp`,
    legend: "Shoe size",
    sizes: ["40", "41", "42", "43", "44", "45", "46"],
    description:
      "Sleek black low-top leather sneaker grounded by a crisp white midsole.",
  },
];

export const getProductById = (id) =>
  RUNWAY_ITEMS.find((item) => String(item.id) === String(id));
