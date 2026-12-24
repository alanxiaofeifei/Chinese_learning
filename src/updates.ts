export const KEY = "updates-seen";

export function lastSeen() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}
