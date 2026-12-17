import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { UserRound, Mail, Package, LogOut } from "lucide-react";

import { useAuth } from "../../hooks/useAuth";
import styles from "./Account.module.scss";

const Account = () => {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (loading) {
    return (
      <main className={styles.page}>
        <p>Cargando tu cuenta...</p>
      </main>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = async () => {
    if (submitting) return;

    setSubmitting(true);
    setError("");

    try {
      await logout();
      navigate("/login", { replace: true });
    } catch {
      setError("No pudimos cerrar sesión. Intentá nuevamente.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span>NØRTH / MI CUENTA</span>

          <h1>
            MI CUENTA<span>.</span>
          </h1>

          <p>Hola, {user.displayName || "bienvenido a NØRTH"}.</p>
        </div>

        <div className={styles.card}>
          <h2>INFORMACIÓN PERSONAL</h2>

          <div className={styles.info}>
            <UserRound size={22} />

            <div>
              <span>Nombre completo</span>
              <p>{user.displayName || "Sin especificar"}</p>
            </div>
          </div>

          <div className={styles.info}>
            <Mail size={22} />

            <div>
              <span>Correo electrónico</span>
              <p>{user.email}</p>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <h2>MIS PEDIDOS</h2>

          <div className={styles.info}>
            <Package size={22} />

            <div>
              <span>Historial de compras</span>
              <p>Próximamente podrás consultar tus pedidos.</p>
            </div>
          </div>
        </div>

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        <button
          type="button"
          className={styles.logout}
          onClick={handleLogout}
          disabled={submitting}
        >
          <LogOut size={20} />

          {submitting ? "CERRANDO SESIÓN..." : "CERRAR SESIÓN"}
        </button>

        <Link to="/" className={styles.backLink}>
          Volver a la tienda
        </Link>
      </div>
    </main>
  );
};

export default Account;
