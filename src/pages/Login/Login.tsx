import { useState, type FormEvent } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { Eye, EyeOff, ArrowRight } from "lucide-react";

import { useAuth } from "../../hooks/useAuth";

import styles from "../../styles/Auth.module.scss";

const allowedRedirects = [
  "/checkout",
  "/account",
  "/favorites",
  "/orders",
  "/cart",
];

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from;

  const redirectTo =
    typeof from === "string" && allowedRedirects.includes(from) ? from : "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submitting) return;

    setError("");
    setSubmitting(true);

    try {
      await login(email.trim(), password);

      navigate(redirectTo, { replace: true });
    } catch {
      setError("No pudimos iniciar sesión. Verificá tus credenciales.");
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
            BIENVENIDO<span>.</span>
          </h1>

          <p>Iniciá sesión para continuar.</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="email">Correo electrónico</label>

            <input
              id="email"
              type="email"
              placeholder="nombre@email.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="password">Contraseña</label>

            <div className={styles.passwordField}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Ingresá tu contraseña"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className={styles.togglePassword}
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                }
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <button type="submit" className={styles.submit} disabled={submitting}>
            {submitting ? "INICIANDO SESIÓN..." : "INICIAR SESIÓN"}

            <ArrowRight size={20} />
          </button>
        </form>

        <div className={styles.footer}>
          <p>
            ¿Todavía no tenés una cuenta? <Link to="/register">Registrate</Link>
          </p>

          <Link to="/" className={styles.backLink}>
            Volver a la tienda
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Login;
