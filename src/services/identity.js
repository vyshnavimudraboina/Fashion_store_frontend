// LocalStorage keeps only a guest identifier/session metadata, never cart or wishlist records.
export function getActiveUserKey(userEmail) {
  if (userEmail) return userEmail.trim().toLowerCase();
  let guestId = localStorage.getItem("fashionGuestId");
  if (!guestId) {
    guestId = `guest-${globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`}`;
    localStorage.setItem("fashionGuestId", guestId);
  }
  return guestId;
}
