import { Heart } from "lucide-react";
import { Link, Navigate } from "react-router";

import { useAuth } from "../../hooks/useAuth";
import { useFavorites } from "../../hooks/useFavorites";
import { useProductsContext } from "../../hooks/useProductsContext";

import ProductCard from "../../components/ProductCard/ProductCard";

import styles from "./Favorites.module.scss";

const Favorites = () => {
  const { user, loading: authLoading } = useAuth();
  const { favorites, loading, error } = useFavorites();
  const { products } = useProductsContext();

  const favoriteProducts = products.filter((product) =>
    favorites.includes(product.id),
  );

  if (authLoading) {
    return <p className={styles.status}>Cargando sesión...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <main className={styles.container}>
      <div className={styles.heading}>
        <span>MI COLECCIÓN</span>
        <h1>
          Mis favoritos<span>.</span>
        </h1>

        <p>Guardá los productos que más te gustan.</p>
      </div>

      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}

      {loading ? (
        <p className={styles.status}>Cargando favoritos...</p>
      ) : favoriteProducts.length === 0 ? (
        !error && (
          <div className={styles.empty}>
            <Heart size={48} strokeWidth={1} />

            <h2>Todavía no tenés favoritos</h2>

            <p>Explorá nuestra colección y guardá tus productos.</p>

            <Link to="/" className={styles.button}>
              Explorar colección
            </Link>
          </div>
        )
      ) : (
        <div className={styles.grid}>
          {favoriteProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
};

export default Favorites;
