// Helpers simples para guardar y leer datos en localStorage

const cache = new Map<string, { raw: string | null; value: unknown }>();
const STORAGE_EVENT = "pocketflow-storage";

export function subscribeStorage(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

export function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const raw = window.localStorage.getItem(key);
    const cached = cache.get(key);

    if (cached && cached.raw === raw) {
      return cached.value as T;
    }

    const parsed = raw ? (JSON.parse(raw) as T) : fallback;
    cache.set(key, { raw, value: parsed });
    return parsed;
  } catch {
    return fallback;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;

  try {
    const raw = JSON.stringify(value);
    window.localStorage.setItem(key, raw);
    cache.set(key, { raw, value });
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // Si el navegador bloquea localStorage o está lleno, evitamos romper la app
  }
}

export function formatEuro(amount: number): string {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
  }).format(amount);
}

export function getTodayISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
