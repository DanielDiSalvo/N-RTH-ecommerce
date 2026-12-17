import { createContext } from "react";

export interface FavoritesContextValue {
  favorites: string[];
  loading: boolean;
  error: string | null;
  isFavorite: (productId: string) => boolean;
  toggleFavorite: (productId: string) => Promise<void>;
}

export const FavoritesContext = createContext<
  FavoritesContextValue | undefined
>(undefined);
