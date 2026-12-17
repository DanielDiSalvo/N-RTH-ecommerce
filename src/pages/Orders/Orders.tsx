import { Link, Navigate } from "react-router";
import { ArrowLeft, Package, CheckCircle2, ShoppingBag } from "lucide-react";

import { useAuth } from "../../hooks/useAuth";
import { useOrders } from "../../hooks/useOrders";

import styles from "./Orders.module.scss";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(price);

const formatDate = (date: Date) =>
  new Intl.DateTimeFormat("es-AR", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(date);

const Orders = () => {
  const { user, loading: authLoading } = useAuth();

  const { orders, loading, error } = useOrders(user?.uid);

  if (authLoading) {
    return <p className={styles.status}>Cargando sesión...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <Link to="/account" className={styles.backLink}>
          <ArrowLeft size={16} />
          Volver a mi cuenta
        </Link>

        <div className={styles.heading}>
          <span>MI ACTIVIDAD</span>

          <h1>
            Mis pedidos<span>.</span>
          </h1>

          <p>Consultá el historial de tus compras en NØRTH.</p>
        </div>

        {loading ? (
          <p className={styles.status}>Cargando tus pedidos...</p>
        ) : error ? (
          <p role="alert" className={styles.error}>
            {error}
          </p>
        ) : orders.length === 0 ? (
          <div className={styles.empty}>
            <ShoppingBag size={48} strokeWidth={1.5} />

            <h2>Todavía no tenés pedidos.</h2>

            <p>Explorá nuestra colección y hacé tu primera compra.</p>

            <Link to="/" className={styles.primary}>
              EXPLORAR PRODUCTOS
            </Link>
          </div>
        ) : (
          <div className={styles.orders}>
            {orders.map((order) => (
              <article key={order.id} className={styles.order}>
                <header className={styles.orderHeader}>
                  <div className={styles.orderIdentity}>
                    <Package size={24} />

                    <div>
                      <span>Número de pedido</span>
                      <strong>{order.id}</strong>
                    </div>
                  </div>

                  <div className={styles.orderDate}>
                    <span>Fecha de compra</span>
                    <strong>{formatDate(order.createdAt)}</strong>
                  </div>

                  <div className={styles.badge}>
                    <CheckCircle2 size={16} />
                    Confirmado
                  </div>
                </header>

                <div className={styles.items}>
                  {order.items.map((item) => (
                    <div
                      key={`${item.productId}-${item.selectedSize}`}
                      className={styles.item}
                    >
                      <Link to={`/product/${item.productId}`}>
                        <img src={item.image} alt={item.name} loading="lazy" />
                      </Link>

                      <div className={styles.itemInfo}>
                        <Link to={`/product/${item.productId}`}>
                          <h3>{item.name}</h3>
                        </Link>

                        <p>Talle: {item.selectedSize}</p>
                        <p>Cantidad: {item.quantity}</p>
                      </div>

                      <strong className={styles.itemPrice}>
                        {formatPrice(item.price * item.quantity)}
                      </strong>
                    </div>
                  ))}
                </div>

                <footer className={styles.orderFooter}>
                  <div className={styles.payment}>
                    <span>Medio de pago</span>
                    <strong>Pago simulado</strong>
                  </div>

                  <div className={styles.total}>
                    <span>Total del pedido</span>
                    <strong>{formatPrice(order.total)}</strong>
                  </div>
                </footer>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Orders;
