import { Router } from "express";
import { randomUUID } from "crypto";

const router = Router();

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  oldPrice: number | null;
  tags: string[];
  images: string[];
  category: string;
  sizes: string[];
  colors: string[];
  inStock: boolean;
  featured: boolean;
  rating: number | null;
  reviewCount: number | null;
  createdAt: string;
}

export const products: Product[] = [
  {
    id: "DNM-" + randomUUID().slice(0, 8).toUpperCase(),
    name: "Slim Fit Indigo",
    description:
      "Классические зауженные джинсы из premium denim. Идеальная посадка, подчёркивает силуэт. Высококачественный хлопок с небольшим добавлением эластана для максимального комфорта в течение всего дня.",
    price: 2490,
    oldPrice: 3200,
    tags: ["slim", "indigo", "классика", "хлопок", "мужские"],
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80",
    ],
    category: "Мужские",
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Indigo", "Dark Blue"],
    inStock: true,
    featured: true,
    rating: 4.8,
    reviewCount: 124,
    createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
  },
  {
    id: "DNM-" + randomUUID().slice(0, 8).toUpperCase(),
    name: "Wide Leg Raw",
    description:
      "Широкие джинсы с необработанным краем — тренд сезона. Raw denim без предварительной стирки сохраняет естественную текстуру ткани. Со временем приобретают уникальный вид, отражающий вашу жизнь.",
    price: 3190,
    oldPrice: null,
    tags: ["wide-leg", "raw", "oversized", "унисекс", "тренд"],
    images: [
      "https://images.unsplash.com/photo-1475178626620-a4d074967452?w=600&q=80",
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80",
    ],
    category: "Унисекс",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Raw Blue", "Black"],
    inStock: true,
    featured: true,
    rating: 4.6,
    reviewCount: 87,
    createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
  },
  {
    id: "DNM-" + randomUUID().slice(0, 8).toUpperCase(),
    name: "Mom Jeans Vintage",
    description:
      "Высокая посадка, свободный крой по бёдрам — культовый силуэт 90-х возвращается. Мягкий стрейч-деним с эффектом потёртости. Отлично сочетаются с топами и кроссовками.",
    price: 2890,
    oldPrice: 3500,
    tags: ["mom", "vintage", "высокая-посадка", "женские", "90е"],
    images: [
      "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=600&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80",
    ],
    category: "Женские",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Light Blue", "White"],
    inStock: true,
    featured: true,
    rating: 4.9,
    reviewCount: 203,
    createdAt: new Date(Date.now() - 1 * 86400000).toISOString(),
  },
  {
    id: "DNM-" + randomUUID().slice(0, 8).toUpperCase(),
    name: "Skinny Black Edition",
    description:
      "Скинни-джинсы чёрного цвета — незаменимый базовый предмет гардероба. Плотный деним с высоким содержанием эластана обеспечивает идеальную посадку и свободу движений. Подходит для любого случая.",
    price: 2190,
    oldPrice: 2700,
    tags: ["skinny", "black", "базовые", "женские", "вечерние"],
    images: [
      "https://images.unsplash.com/photo-1548286978-f218023f8d18?w=600&q=80",
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&q=80",
    ],
    category: "Женские",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black"],
    inStock: true,
    featured: false,
    rating: 4.7,
    reviewCount: 315,
    createdAt: new Date(Date.now() - 14 * 86400000).toISOString(),
  },
  {
    id: "DNM-" + randomUUID().slice(0, 8).toUpperCase(),
    name: "Straight Cut Stonewashed",
    description:
      "Прямые джинсы со стиркой stone-wash — классика, которая никогда не выходит из моды. Универсальный крой подойдёт любому типу фигуры. 100% хлопок, произведён экологически.",
    price: 2650,
    oldPrice: null,
    tags: ["straight", "stonewash", "мужские", "классика", "хлопок"],
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",
    ],
    category: "Мужские",
    sizes: ["30", "32", "34", "36", "38"],
    colors: ["Stone Blue", "Medium Blue"],
    inStock: true,
    featured: false,
    rating: 4.5,
    reviewCount: 98,
    createdAt: new Date(Date.now() - 21 * 86400000).toISOString(),
  },
  {
    id: "DNM-" + randomUUID().slice(0, 8).toUpperCase(),
    name: "Bootcut Dark Rinse",
    description:
      "Джинсы с клёшем от колена в тёмном оттенке — элегантный вариант для офиса и вечерних выходов. Тёмный деним без потёртостей визуально удлиняет ноги. Идеальны под каблук.",
    price: 2990,
    oldPrice: 3800,
    tags: ["bootcut", "dark", "офисные", "женские", "элегантные"],
    images: [
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80",
      "https://images.unsplash.com/photo-1475178626620-a4d074967452?w=600&q=80",
    ],
    category: "Женские",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Dark Navy", "Dark Blue"],
    inStock: false,
    featured: false,
    rating: 4.4,
    reviewCount: 62,
    createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
  },
  {
    id: "DNM-" + randomUUID().slice(0, 8).toUpperCase(),
    name: "Cargo Denim Loose",
    description:
      "Карго-джинсы свободного кроя с боковыми карманами — функциональность встречает уличный стиль. Плотный деним, усиленные швы. Для тех, кто ценит пространство и практичность.",
    price: 3490,
    oldPrice: null,
    tags: ["cargo", "loose", "streetwear", "унисекс", "карманы"],
    images: [
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&q=80",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80",
    ],
    category: "Унисекс",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Khaki", "Black", "Blue"],
    inStock: true,
    featured: true,
    rating: 4.7,
    reviewCount: 156,
    createdAt: new Date(Date.now() - 5 * 86400000).toISOString(),
  },
  {
    id: "DNM-" + randomUUID().slice(0, 8).toUpperCase(),
    name: "Relaxed Fit Acid Wash",
    description:
      "Расслабленный крой с кислотной стиркой — яркий акцент в любом образе. Acid wash создаёт уникальный узор на каждой паре. Мягкий деним, приятный к телу с первого надевания.",
    price: 2750,
    oldPrice: 3100,
    tags: ["relaxed", "acid-wash", "яркие", "мужские", "casual"],
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80",
      "https://images.unsplash.com/photo-1548286978-f218023f8d18?w=600&q=80",
    ],
    category: "Мужские",
    sizes: ["30", "32", "34", "36"],
    colors: ["Acid Blue", "Acid Grey"],
    inStock: true,
    featured: false,
    rating: 4.3,
    reviewCount: 44,
    createdAt: new Date(Date.now() - 10 * 86400000).toISOString(),
  },
];

router.get("/products", (req, res) => {
  const { search, tags, category, minPrice, maxPrice, size, color, sortBy } =
    req.query as Record<string, string>;

  let result = [...products];

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.id.toLowerCase().includes(q),
    );
  }

  if (tags) {
    const tagList = tags.split(",").map((t) => t.trim().toLowerCase());
    result = result.filter((p) =>
      tagList.some((tag) => p.tags.map((t) => t.toLowerCase()).includes(tag)),
    );
  }

  if (category) {
    result = result.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase(),
    );
  }

  if (minPrice) {
    result = result.filter((p) => p.price >= Number(minPrice));
  }

  if (maxPrice) {
    result = result.filter((p) => p.price <= Number(maxPrice));
  }

  if (size) {
    result = result.filter((p) =>
      p.sizes.map((s) => s.toLowerCase()).includes(size.toLowerCase()),
    );
  }

  if (color) {
    result = result.filter((p) =>
      p.colors.some((c) => c.toLowerCase().includes(color.toLowerCase())),
    );
  }

  if (sortBy === "price_asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price_desc") {
    result.sort((a, b) => b.price - a.price);
  } else if (sortBy === "newest") {
    result.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  } else if (sortBy === "popular") {
    result.sort((a, b) => (b.reviewCount ?? 0) - (a.reviewCount ?? 0));
  }

  res.json(result);
});

router.get("/products/featured", (_req, res) => {
  const featured = products.filter((p) => p.featured);
  res.json(featured);
});

router.get("/products/stats", (_req, res) => {
  const allTags = [...new Set(products.flatMap((p) => p.tags))];
  const categories = [...new Set(products.map((p) => p.category))].map(
    (name) => ({
      name,
      count: products.filter((p) => p.category === name).length,
    }),
  );
  const prices = products.map((p) => p.price);
  res.json({
    total: products.length,
    categories,
    tags: allTags,
    priceRange: {
      min: Math.min(...prices),
      max: Math.max(...prices),
    },
  });
});

router.get("/products/:productId", (req, res) => {
  const product = products.find((p) => p.id === req.params.productId);
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  res.json(product);
});

export default router;
