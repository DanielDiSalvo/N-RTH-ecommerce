import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { FavoritesContext } from "./favoritesContext";
import { useAuth } from "../hooks/useAuth";

import {
  getFavorites,
  addFavorite,
  removeFavorite,
} from "../services/favoritesService";

interface FavoritesProviderProps {
  children: ReactNode;
}

interface FavoritesState {
  userId: string | null;
  favorites: string[];
  loading: boolean;
  error: string | null;
}

const FavoritesProvider = ({ children }: FavoritesProviderProps) => {
  const { user } = useAuth();
  const userId = user?.uid ?? null;

  const pending = useRef(new Set<string>());

  const [state, setState] = useState<FavoritesState>({
    userId: null,
    favorites: [],
    loading: false,
    error: null,
  });

  const favorites = state.userId === userId ? state.favorites : [];

  const loading = userId !== null && (state.userId !== userId || state.loading);

  const error = state.userId === userId ? state.error : null;

  useEffect(() => {
    if (!userId) return;

    let active = true;

    getFavorites(userId)
      .then((data) => {
        if (active) {
          setState({
            userId,
            favorites: data,
            loading: false,
            error: null,
          });
        }
      })
      .catch(() => {
        if (active) {
          setState({
            userId,
            favorites: [],
            loading: false,
            error: "No pudimos cargar tus favoritos.",
          });
        }
      });

    return () => {
      active = false;
    };
  }, [userId]);

  const isFavorite = (productId: string): boolean =>
    favorites.includes(productId);

  const toggleFavorite = async (productId: string): Promise<void> => {
    if (!userId || loading) return;

    const operationKey = `${userId}:${productId}`;

    if (pending.current.has(operationKey)) return;

    pending.current.add(operationKey);

    const alreadyFavorite = isFavorite(productId);

    try {
      if (alreadyFavorite) {
        await removeFavorite(userId, productId);
      } else {
        await addFavorite(userId, productId);
      }

      setState((previous) => {
        if (previous.userId !== userId) return previous;

        return {
          ...previous,
          favorites: alreadyFavorite
            ? previous.favorites.filter((id) => id !== productId)
            : [...new Set([...previous.favorites, productId])],
          error: null,
        };
      });
    } catch {
      setState((previous) =>
        previous.userId === userId
          ? {
              ...previous,
              error: "No pudimos actualizar tus favoritos.",
            }
          : previous,
      );
    } finally {
      pending.current.delete(operationKey);
    }
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        loading,
        error,
        isFavorite,
        toggleFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export default FavoritesProvider;
