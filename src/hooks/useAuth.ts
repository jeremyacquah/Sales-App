import { useEffect, useState, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const CURRENT_USER_KEY = "current_user_v1";
const USERS_KEY = "users_v1";

type User = { id: string; name: string; email: string; password: string };

export default function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const loadCurrent = useCallback(async () => {
    setLoading(true);
    try {
      const raw = await AsyncStorage.getItem(CURRENT_USER_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch (e) {
      console.error("useAuth loadCurrent error:", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCurrent();
  }, [loadCurrent]);

  async function persistCurrent(u: User | null) {
    try {
      if (u) await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(u));
      else await AsyncStorage.removeItem(CURRENT_USER_KEY);
      setUser(u);
    } catch (e) {
      console.error("persistCurrent error:", e);
      throw new Error("Storage error (persist)");
    }
  }

  async function getUsers(): Promise<User[]> {
    try {
      const raw = await AsyncStorage.getItem(USERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.error("getUsers error:", e);
      throw new Error("Storage error (read users)");
    }
  }

  async function saveUsers(list: User[]) {
    try {
      await AsyncStorage.setItem(USERS_KEY, JSON.stringify(list));
    } catch (e) {
      console.error("saveUsers error:", e);
      throw new Error("Storage error (save users)");
    }
  }

  async function register(name: string, email: string, password: string) {
    if (!email || !password) throw new Error("Email and password are required");
    try {
      const users = await getUsers();
      if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
        throw new Error("Email already registered");
      }
      const newUser: User = {
        id: Math.random().toString(36).slice(2, 9),
        name,
        email,
        password, // demo only
      };
      const next = [...users, newUser];
      await saveUsers(next);
      await persistCurrent(newUser);
      return newUser;
    } catch (e: any) {
      console.error("register error:", e);
      // rethrow with friendly message
      throw new Error(e?.message || "Registration failed (storage)");
    }
  }

  async function login(email: string, password: string) {
    try {
      const users = await getUsers();
      const found = users.find(
        (u) =>
          u.email.toLowerCase() === email.toLowerCase() &&
          u.password === password,
      );
      if (!found) throw new Error("Invalid credentials");
      await persistCurrent(found);
      return found;
    } catch (e: any) {
      console.error("login error:", e);
      throw new Error(e?.message || "Login failed (storage)");
    }
  }

  async function logout() {
    await persistCurrent(null);
  }

  return { user, loading, register, login, logout, reload: loadCurrent };
}
