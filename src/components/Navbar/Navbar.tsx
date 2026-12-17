import { useState } from "react";
import {
  Search,
  ShoppingBag,
  UserRound,
  UserRoundCheck,
  X,
  Heart,
  Menu,
  ChevronRight,
} from "lucide-react";

import { Link, NavLink } from "react-router";

import { useCart } from "../../hooks/useCart";
import { useAuth } from "../../hooks/useAuth";

import ProductSearch from "../ProductSearch/ProductSearch";

import styles from "./Navbar.module.scss";

type ActivePanel = "search" | "menu" | null;

const navigation = [
  { label: "Inicio", path: "/" },
  { label: "Zapatillas", path: "/category/zapatillas" },
  { label: "Remeras", path: "/category/remeras" },
  { label: "Camperas", path: "/category/camperas" },
  { label: "Buzos", path: "/category/buzos" },
];

const Navbar = () => {
  const { totalItems } = useCart();
  const { user, loading } = useAuth();

  const [activePanel, setActivePanel] = useState<ActivePanel>(null);

  const isSearchOpen = activePanel === "search";
  const isMenuOpen = activePanel === "menu";

  const togglePanel = (panel: ActivePanel) => {
    setActivePanel((previous) => (previous === panel ? null : panel));
  };

  const closePanel = () => setActivePanel(null);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <button
          type="button"
          className={styles.menuButton}
          aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isMenuOpen}
          aria-controls={isMenuOpen ? "mobile-navigation" : undefined}
          onClick={() => togglePanel("menu")}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <Link to="/" className={styles.logo} onClick={closePanel}>
          NØRTH<span>.</span>
        </Link>

        <nav className={styles.navigation} aria-label="Navegación principal">
          {navigation.map(({ label, path }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              onClick={closePanel}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            aria-label={isSearchOpen ? "Cerrar buscador" : "Buscar"}
            aria-expanded={isSearchOpen}
            aria-controls={isSearchOpen ? "product-search" : undefined}
            onClick={() => togglePanel("search")}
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
              onClick={closePanel}
            >
              {user ? <UserRoundCheck size={21} /> : <UserRound size={21} />}
            </Link>
          )}

          <Link
            to="/cart"
            className={styles.cartLink}
            aria-label={`Ver carrito, ${totalItems} productos`}
            onClick={closePanel}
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
            onClick={closePanel}
          >
            <Heart size={21} />
          </Link>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          className={styles.mobileNavigation}
          aria-label="Navegación móvil"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              closePanel();
            }
          }}
        >
          {navigation.map(({ label, path }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              onClick={closePanel}
            >
              <span>{label}</span>
              <ChevronRight size={18} />
            </NavLink>
          ))}
        </nav>
      )}

      {isSearchOpen && <ProductSearch onClose={closePanel} />}
    </header>
  );
};

export default Navbar;
