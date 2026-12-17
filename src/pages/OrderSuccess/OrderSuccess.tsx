import { CheckCircle2, ArrowRight, Package } from "lucide-react";
import { Link, Navigate, useParams } from "react-router";

import { useAuth } from "../../hooks/useAuth";

import styles from "./OrderSuccess.module.scss";

const OrderSuccess = () => {
  const { orderId } = useParams();
  const { user, loading } = useAuth();

  if (loading) {
    return <p className={styles.status}>Cargando sesión...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!orderId) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.icon}>
          <CheckCircle2 size={64} strokeWidth={1.5} />
        </div>

        <span className={styles.eyebrow}>PEDIDO RECIBIDO</span>

        <h1>
          ¡Gracias por tu compra<span>!</span>
        </h1>

        <p className={styles.description}>
          Tu pedido simulado fue registrado. Gracias por elegir NØRTH.
        </p>

        <div className={styles.order}>
          <Package size={24} />

          <div>
            <span>Número de pedido</span>
            <strong>{orderId}</strong>
          </div>
        </div>

        <div className={styles.notice}>
          Esta compra es una simulación. No se realizó ningún cobro ni se
          enviarán productos.
        </div>

        <div className={styles.actions}>
          <Link to="/orders" className={styles.primary}>
            VER MIS PEDIDOS
            <ArrowRight size={18} />
          </Link>

          <Link to="/" className={styles.secondary}>
            SEGUIR COMPRANDO
          </Link>
        </div>
      </div>
    </main>
  );
};

export default OrderSuccess;
