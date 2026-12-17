import { useEffect, useState } from "react";

import { getOrders } from "../services/orderService";
import type { Order } from "../types/order";

interface OrdersState {
  userId: string | null;
  orders: Order[];
  error: string | null;
}

export const useOrders = (userId: string | undefined) => {
  const [state, setState] = useState<OrdersState>({
    userId: null,
    orders: [],
    error: null,
  });

  useEffect(() => {
    if (!userId) return;

    let active = true;

    getOrders(userId)
      .then((orders) => {
        if (!active) return;

        setState({
          userId,
          orders,
          error: null,
        });
      })
      .catch((error) => {
        if (!active) return;

        console.error("Error fetching orders:", error);

        setState({
          userId,
          orders: [],
          error: "No pudimos recuperar tus pedidos.",
        });
      });

    return () => {
      active = false;
    };
  }, [userId]);

  const isCurrentUser = !!userId && state.userId === userId;

  return {
    orders: isCurrentUser ? state.orders : [],
    loading: !!userId && !isCurrentUser,
    error: isCurrentUser ? state.error : null,
  };
};
