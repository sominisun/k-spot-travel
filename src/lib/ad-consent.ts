export type TcfData = {
  eventStatus?: string;
  cmpStatus?: string;
  listenerId?: number;
  gdprApplies?: boolean;
  purpose?: { consents?: Record<number, boolean> };
  vendor?: { consents?: Record<number, boolean> };
};
export function permitsAds(data: TcfData | undefined, success: boolean) {
  if (!success || data?.cmpStatus !== "loaded" || !["tcloaded", "useractioncomplete"].includes(data.eventStatus ?? "")) return false;
  // Google's CMP reports gdprApplies false where no consent message is required.
  if (data.gdprApplies === false) return true;
  return [1, 3, 4].every(id => data.purpose?.consents?.[id] === true) && data.vendor?.consents?.[755] === true;
}
let allowed = false;
let ready = false;
let scriptReady = false;
const listeners = new Set<() => void>();
export function subscribeToAds(callback: () => void) { listeners.add(callback); return () => { listeners.delete(callback); }; }
function emit() { listeners.forEach(callback => callback()); }
export const adConsentAllowed = () => allowed;
export const cmpApiReady = () => ready;
export const adScriptReady = () => scriptReady;
export function setAdConsent(value: boolean) { if (!value && typeof window !== "undefined" && window.adsbygoogle) window.adsbygoogle.pauseAdRequests = 1; if (allowed !== value) { allowed = value; emit(); } }
export function setCmpReady(value: boolean) { if (ready !== value) { ready = value; emit(); } }
export function setAdScriptReady() { scriptReady = true; emit(); }

declare global {
  interface Window {
    __tcfapi?: (command: string, version: number, callback: (data: TcfData, success: boolean) => void, parameter?: number) => void;
    googlefc?: { callbackQueue: Array<Record<string, () => void>>; showRevocationMessage?: () => void };
    adsbygoogle?: { push: (entry: object) => unknown; pauseAdRequests?: number; loaded?: boolean };
  }
}
