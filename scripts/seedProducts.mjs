import { readFile } from "node:fs/promises";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const credentials = JSON.parse(
  await readFile(new URL("../serviceAccountKey.json", import.meta.url), "utf8"),
);

initializeApp({
  credential: cert(credentials),
});

const db = getFirestore();

const CLOUDINARY_BASE_URL =
  "https://res.cloudinary.com/mnug5clq/image/upload/f_auto,q_auto,w_800";

const products = [
  {
    id: "north-runner",
    name: "NØRTH Runner",
    description: "Zapatillas urbanas de alto rendimiento.",
    price: 89990,
    category: "zapatillas",
    images: [`${CLOUDINARY_BASE_URL}/zapatillas.png`],
    sizes: ["39", "40", "41", "42", "43"],
    colors: ["Negro"],
    stock: 12,
    featured: true,
  },
  {
    id: "north-essential-tee",
    name: "NØRTH Essential Tee",
    description: "Remera oversized de algodón premium.",
    price: 34990,
    category: "remeras",
    images: [`${CLOUDINARY_BASE_URL}/remeras.png`],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Negro"],
    stock: 20,
    featured: true,
  },
  {
    id: "north-puffer",
    name: "NØRTH Puffer Jacket",
    description: "Campera térmica de diseño urbano.",
    price: 129990,
    category: "camperas",
    images: [`${CLOUDINARY_BASE_URL}/camperas.png`],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Negro"],
    stock: 8,
    featured: true,
  },
  {
    id: "north-hoodie",
    name: "NØRTH Oversized Hoodie",
    description: "Buzo de algodón con corte oversized.",
    price: 69990,
    category: "buzos",
    images: [`${CLOUDINARY_BASE_URL}/buzos.png`],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Gris oscuro"],
    stock: 15,
    featured: true,
  },
];

try {
  const batch = db.batch();

  for (const { id, ...data } of products) {
    const productRef = db.collection("products").doc(id);
    batch.create(productRef, data);
  }

  await batch.commit();

  console.log(`✅ ${products.length} productos cargados en Firestore`);
} catch (error) {
  console.error("❌ Error al cargar productos:", error);
  process.exitCode = 1;
}
