export const CONSENT_KEY = "ks2-consent";
export const CONSENT_EVENT = "ks2:consent-change";

export type ConsentChoice = "accepted" | "declined";
let sessionChoice: ConsentChoice | null = null;

export function consentChoice(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "accepted" || value === "declined" ? value : null;
  } catch { return sessionChoice; }
}

export function consentAccepted() {
  return consentChoice() === "accepted";
}

export function subscribeToConsent(onStoreChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(CONSENT_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

export function setConsent(choice: ConsentChoice) {
  sessionChoice = choice;
  try { localStorage.setItem(CONSENT_KEY, choice); } catch { /* Choice lasts for this page when storage is unavailable. */ }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: { state: choice } }));
}

export function reopenConsent() {
  sessionChoice = null;
  try { localStorage.removeItem(CONSENT_KEY); } catch { /* The banner can still reopen without storage. */ }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: { state: "unset" } }));
}
