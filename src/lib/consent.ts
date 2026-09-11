export const CONSENT_KEY = "ks2-consent";
export const CONSENT_EVENT = "ks2:consent-change";

export type ConsentChoice = "accepted" | "declined";

export function consentAccepted() {
  return typeof window !== "undefined" && localStorage.getItem(CONSENT_KEY) === "accepted";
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
  localStorage.setItem(CONSENT_KEY, choice);
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: { state: choice } }));
}

export function reopenConsent() {
  localStorage.removeItem(CONSENT_KEY);
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: { state: "unset" } }));
}
