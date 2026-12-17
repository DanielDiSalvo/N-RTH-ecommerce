import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { Link } from "react-router";

import { normalizeText } from "../../utils/normalizeText";
import { useProductsContext } from "../../hooks/useProductsContext";

import styles from "./ProductSearch.module.scss";

interface ProductSearchProps {
  onClose: () => void;
}

const ProductSearch = ({ onClose }: ProductSearchProps) => {
  const [query, setQuery] = useState("");
  const { products } = useProductsContext();
  const inputRef = useRef<HTMLInputElement>(null);

  const normalizedQuery = normalizeText(query);

  const results = normalizedQuery
    ? products.filter((product) =>
        normalizeText(
          `${product.name} ${product.category} ${product.description}`,
        ).includes(normalizedQuery),
      )
    : [];

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <section
      id="product-search"
      className={styles.search}
      aria-label="Buscador de productos"
    >
      <div className={styles.container}>
        <div className={styles.inputWrapper}>
          <Search size={22} />

          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="¿Qué estás buscando?"
            aria-label="Buscar productos"
          />

          <button type="button" onClick={onClose} aria-label="Cerrar buscador">
            <X size={22} />
          </button>
        </div>

        {normalizedQuery && (
          <div className={styles.results}>
            <p className={styles.resultsCount} aria-live="polite">
              {results.length} resultados
            </p>

            {results.length === 0 ? (
              <p className={styles.empty}>
                No encontramos productos para tu búsqueda.
              </p>
            ) : (
              results.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className={styles.product}
                  onClick={onClose}
                >
                  <img src={product.images[0]} alt={product.name} />

                  <div className={styles.productInfo}>
                    <span>{product.name}</span>

                    <strong>
                      {product.price.toLocaleString("es-AR", {
                        style: "currency",
                        currency: "ARS",
                        maximumFractionDigits: 0,
                      })}
                    </strong>
                  </div>
                </Link>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductSearch;
