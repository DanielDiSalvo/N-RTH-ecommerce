import { Heart } from "lucide-react";
import { useNavigate } from "react-router";

import { useAuth } from "../../hooks/useAuth";
import { useFavorites } from "../../hooks/useFavorites";

import styles from "./FavoriteButton.module.scss";

interface FavoriteButtonProps {
  productId: string;
  productName: string;
  className?: string;
}

const FavoriteButton = ({
  productId,
  productName,
  className = "",
}: FavoriteButtonProps) => {
  const navigate = useNavigate();

  const { user, loading: authLoading } = useAuth();
  const { isFavorite, toggleFavorite, loading } = useFavorites();

  const active = isFavorite(productId);

  const handleClick = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    await toggleFavorite(productId);
  };

  return (
    <button
      type="button"
      className={`${styles.button} ${className} ${active ? styles.active : ""}`}
      aria-label={
        active
          ? `Quitar ${productName} de favoritos`
          : `Agregar ${productName} a favoritos`
      }
      aria-pressed={active}
      disabled={loading || authLoading}
      onClick={handleClick}
    >
      <Heart size={20} fill={active ? "currentColor" : "none"} />
    </button>
  );
};

export default FavoriteButton;
