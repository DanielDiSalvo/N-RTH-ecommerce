import {
  collection,
  doc,
  getDocs,
  setDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../config/firebaseConfig";

const getFavoritesCollection = (userId: string) =>
  collection(db, "users", userId, "favorites");

export const getFavorites = async (userId: string): Promise<string[]> => {
  const snapshot = await getDocs(getFavoritesCollection(userId));

  return snapshot.docs.map((document) => document.id);
};

export const addFavorite = async (
  userId: string,
  productId: string,
): Promise<void> => {
  const favoriteRef = doc(getFavoritesCollection(userId), productId);

  await setDoc(favoriteRef, {
    productId,
    createdAt: serverTimestamp(),
  });
};

export const removeFavorite = async (
  userId: string,
  productId: string,
): Promise<void> => {
  const favoriteRef = doc(getFavoritesCollection(userId), productId);

  await deleteDoc(favoriteRef);
};
