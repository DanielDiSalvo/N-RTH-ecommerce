import { useState } from "react";
import {
  Search,
  ShoppingBag,
  UserRound,
  UserRoundCheck,
  X,
  Heart,
} from "lucide-react";

import { Link, NavLink } from "react-router";
import { useCart } from "../../hooks/useCart";
import { useAuth } from "../../hooks/useAuth";

import ProductSearch from "../ProductSearch/ProductSearch";

import styles from "./Navbar.module.scss";

const Navbar = () => {
  const { totalItems } = useCart();
  const { user, loading } = useAuth();

  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          NØRTH<span>.</span>
        </Link>

        <nav className={styles.navigation}>
          <NavLink to="/" end>
            Inicio
          </NavLink>

          <NavLink to="/category/zapatillas">Zapatillas</NavLink>

          <NavLink to="/category/remeras">Remeras</NavLink>

          <NavLink to="/category/camperas">Camperas</NavLink>

          <NavLink to="/category/buzos">Buzos</NavLink>
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            aria-label={isSearchOpen ? "Cerrar buscador" : "Buscar"}
            aria-expanded={isSearchOpen}
            aria-controls={isSearchOpen ? "product-search" : undefined}
            onClick={() => setIsSearchOpen((previous) => !previous)}
          >
            {isSearchOpen ? <X size={21} /> : <Search size={21} />}
          </button>

          {loading ? (
            <button type="button" aria-label="Cargando sesión" disabled>
              <UserRound size={21} />
            </button>
          ) : (
            <Link
              to={user ? "/account" : "/login"}
              className={`${styles.accountLink} ${
                user ? styles.authenticated : ""
              }`}
              aria-label={user ? "Mi cuenta" : "Iniciar sesión"}
              title={
                user
                  ? `Hola, ${user.displayName || user.email}`
                  : "Iniciar sesión"
              }
            >
              {user ? <UserRoundCheck size={21} /> : <UserRound size={21} />}
            </Link>
          )}

          <Link
            to="/cart"
            className={styles.cartLink}
            aria-label={`Ver carrito, ${totalItems} productos`}
          >
            <ShoppingBag size={21} />

            {totalItems > 0 && (
              <span className={styles.cartCount}>{totalItems}</span>
            )}
          </Link>

          <Link
            to="/favorites"
            className={styles.accountLink}
            aria-label="Mis favoritos"
            title="Mis favoritos"
          >
            <Heart size={21} />
          </Link>
        </div>
      </div>

      {isSearchOpen && <ProductSearch onClose={() => setIsSearchOpen(false)} />}
    </header>
  );
};

export default Navbar;
