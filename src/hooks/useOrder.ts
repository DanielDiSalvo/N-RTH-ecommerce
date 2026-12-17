import { useEffect, useState } from "react";

import { getOrderById } from "../services/orderService";
import type { Order } from "../types/order";

interface OrderState {
  key: string;
  order: Order | null;
  error: string | null;
}

export const useOrder = (
  userId: string | undefined,
  orderId: string | undefined,
) => {
  const key = `${userId}-${orderId}`;

  const [state, setState] = useState<OrderState>({
    key: "",
    order: null,
    error: null,
  });

  useEffect(() => {
    if (!userId || !orderId) return;

    let active = true;

    getOrderById(userId, orderId)
      .then((order) => {
        if (!active) return;

        setState({
          key,
          order,
          error: null,
        });
      })
      .catch((error) => {
        if (!active) return;

        console.error("Error fetching order:", error);

        setState({
          key,
          order: null,
          error: "No pudimos recuperar tu pedido.",
        });
      });

    return () => {
      active = false;
    };
  }, [userId, orderId, key]);

  const isCurrentOrder = state.key === key;

  return {
    order: isCurrentOrder ? state.order : null,
    loading: !!userId && !!orderId && !isCurrentOrder,
    error: isCurrentOrder ? state.error : null,
  };
};
