import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  type User,
} from "firebase/auth";

import { auth } from "../config/firebaseConfig";

export const registerUser = async (
  name: string,
  email: string,
  password: string,
): Promise<User> => {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);

  await updateProfile(user, {
    displayName: name,
  });

  return user;
};

export const loginUser = async (
  email: string,
  password: string,
): Promise<User> => {
  const { user } = await signInWithEmailAndPassword(auth, email, password);

  return user;
};

export const logoutUser = async (): Promise<void> => {
  await signOut(auth);
};

export const subscribeToAuthChanges = (
  callback: (user: User | null) => void,
) => {
  return onAuthStateChanged(auth, callback);
};
