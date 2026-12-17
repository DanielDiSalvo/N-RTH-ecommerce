import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../config/firebaseConfig";

import type { Order, CreateOrderInput } from "../types/order";

const getOrdersCollection = (userId: string) =>
  collection(db, "users", userId, "orders");

export const createOrder = async (order: CreateOrderInput): Promise<string> => {
  const orderRef = await addDoc(getOrdersCollection(order.userId), {
    ...order,
    createdAt: serverTimestamp(),
  });

  return orderRef.id;
};

export const getOrders = async (userId: string): Promise<Order[]> => {
  const ordersQuery = query(
    getOrdersCollection(userId),
    orderBy("createdAt", "desc"),
  );

  const snapshot = await getDocs(ordersQuery);

  return snapshot.docs.map((document) => {
    const data = document.data();

    return {
      ...data,
      id: document.id,
      createdAt: data.createdAt.toDate(),
    } as Order;
  });
};

export const getOrderById = async (
  userId: string,
  orderId: string,
): Promise<Order | null> => {
  const orderRef = doc(getOrdersCollection(userId), orderId);

  const snapshot = await getDoc(orderRef);

  if (!snapshot.exists()) {
    return null;
  }

  const data = snapshot.data();

  return {
    ...data,
    id: snapshot.id,
    createdAt: data.createdAt.toDate(),
  } as Order;
};
