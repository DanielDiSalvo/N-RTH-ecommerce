import type { Category } from "../types/category";

const CLOUDINARY_BASE_URL =
  "https://res.cloudinary.com/mnug5clq/image/upload/f_auto,q_auto,w_800";

export const categories: Category[] = [
  {
    id: "zapatillas",
    name: "Zapatillas",
    image: `${CLOUDINARY_BASE_URL}/zapatillas.png`,
  },
  {
    id: "remeras",
    name: "Remeras",
    image: `${CLOUDINARY_BASE_URL}/remeras.png`,
  },
  {
    id: "camperas",
    name: "Camperas",
    image: `${CLOUDINARY_BASE_URL}/camperas.png`,
  },
  {
    id: "buzos",
    name: "Buzos",
    image: `${CLOUDINARY_BASE_URL}/buzos.png`,
  },
];
