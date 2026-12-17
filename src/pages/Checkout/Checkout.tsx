import { useRef, useState } from "react";
import type { FormEvent } from "react";

import { Link, Navigate, useNavigate } from "react-router";
import { ArrowLeft, Lock, Truck } from "lucide-react";

import { useAuth } from "../../hooks/useAuth";
import { useCart } from "../../hooks/useCart";
import { createOrder } from "../../services/orderService";

import type { ShippingAddress, CreateOrderInput } from "../../types/order";

import styles from "./Checkout.module.scss";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(price);

const Checkout = () => {
  const navigate = useNavigate();

  const { user, loading: authLoading } = useAuth();
  const { items, subtotal, totalItems, clearCart } = useCart();

  const [form, setForm] = useState<ShippingAddress>({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    province: "",
    postalCode: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submittingRef = useRef(false);

  const shippingCost = 0;
  const total = subtotal + shippingCost;

  const handleChange = (field: keyof ShippingAddress, value: string) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!user || items.length === 0 || submittingRef.current) {
      return;
    }

    const shippingAddress: ShippingAddress = {
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      province: form.province.trim(),
      postalCode: form.postalCode.trim(),
    };

    if (Object.values(shippingAddress).some((value) => !value)) {
      setError("Completá todos los datos de envío.");
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    setError(null);

    const order: CreateOrderInput = {
      userId: user.uid,
      items: items.map(({ product, selectedSize, quantity }) => ({
        productId: product.id,
        name: product.name,
        image: product.images[0] ?? "",
        price: product.price,
        selectedSize,
        quantity,
      })),
      shippingAddress,
      subtotal,
      shippingCost,
      total,
      status: "confirmed",
      paymentMethod: "simulated",
    };

    try {
      const orderId = await createOrder(order);

      navigate(`/order-success/${orderId}`, {
        replace: true,
      });

      clearCart();
    } catch (error) {
      console.error("Error creating order:", error);

      setError("No pudimos confirmar tu compra. Intentá nuevamente.");
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  if (authLoading) {
    return <p className={styles.status}>Cargando sesión...</p>;
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: "/checkout" }} replace />;
  }

  if (items.length === 0 && !submitting) {
    return <Navigate to="/cart" replace />;
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <Link to="/cart" className={styles.backLink}>
          <ArrowLeft size={16} />
          Volver al carrito
        </Link>

        <div className={styles.heading}>
          <span>ÚLTIMO PASO</span>

          <h1>
            Finalizar compra<span>.</span>
          </h1>

          <p>Completá tus datos para confirmar el pedido.</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.layout}>
          <section className={styles.shipping}>
            <h2>
              <Truck size={22} />
              Datos de envío
            </h2>

            <fieldset className={styles.fields} disabled={submitting}>
              <label className={styles.field}>
                Nombre y apellido
                <input
                  type="text"
                  autoComplete="name"
                  value={form.fullName}
                  onChange={(event) =>
                    handleChange("fullName", event.target.value)
                  }
                  required
                />
              </label>

              <label className={styles.field}>
                Correo electrónico
                <input
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) =>
                    handleChange("email", event.target.value)
                  }
                  required
                />
              </label>

              <label className={styles.field}>
                Teléfono
                <input
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(event) =>
                    handleChange("phone", event.target.value)
                  }
                  required
                />
              </label>

              <label className={styles.field}>
                Dirección
                <input
                  type="text"
                  autoComplete="street-address"
                  value={form.address}
                  onChange={(event) =>
                    handleChange("address", event.target.value)
                  }
                  required
                />
              </label>

              <div className={styles.fieldRow}>
                <label className={styles.field}>
                  Ciudad
                  <input
                    type="text"
                    autoComplete="address-level2"
                    value={form.city}
                    onChange={(event) =>
                      handleChange("city", event.target.value)
                    }
                    required
                  />
                </label>

                <label className={styles.field}>
                  Provincia
                  <input
                    type="text"
                    autoComplete="address-level1"
                    value={form.province}
                    onChange={(event) =>
                      handleChange("province", event.target.value)
                    }
                    required
                  />
                </label>
              </div>

              <label className={styles.field}>
                Código postal
                <input
                  type="text"
                  autoComplete="postal-code"
                  value={form.postalCode}
                  onChange={(event) =>
                    handleChange("postalCode", event.target.value)
                  }
                  required
                />
              </label>
            </fieldset>
          </section>

          <aside className={styles.summary}>
            <h2>Resumen de compra</h2>

            <div className={styles.products}>
              {items.map(({ product, selectedSize, quantity }) => (
                <article
                  key={`${product.id}-${selectedSize}`}
                  className={styles.product}
                >
                  <img src={product.images[0]} alt={product.name} />

                  <div className={styles.productInfo}>
                    <h3>{product.name}</h3>

                    <p>
                      Talle: {selectedSize} · Cantidad: {quantity}
                    </p>

                    <strong>{formatPrice(product.price * quantity)}</strong>
                  </div>
                </article>
              ))}
            </div>

            <div className={styles.summaryRow}>
              <span>Productos ({totalItems})</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            <div className={styles.summaryRow}>
              <span>Envío</span>
              <span>Gratis</span>
            </div>

            <div className={styles.total}>
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>

            <div className={styles.payment}>
              <Lock size={18} />

              <div>
                <strong>Pago simulado</strong>
                <p>No se realizará ningún cobro.</p>
              </div>
            </div>

            {error && (
              <p role="alert" className={styles.error}>
                {error}
              </p>
            )}

            <button
              type="submit"
              className={styles.confirm}
              disabled={submitting}
            >
              {submitting ? "PROCESANDO PEDIDO..." : "CONFIRMAR COMPRA"}
            </button>
          </aside>
        </form>
      </div>
    </main>
  );
};

export default Checkout;
