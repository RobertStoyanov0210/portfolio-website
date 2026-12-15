// localStorage can throw (privacy modes, disabled storage), so every access is guarded.
export function getPreference(key, fallback = null) {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

export function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The site still works when browser storage is unavailable.
  }
}
