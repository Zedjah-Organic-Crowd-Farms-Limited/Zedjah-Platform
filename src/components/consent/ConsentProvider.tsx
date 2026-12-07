"use client";

import { createContext, useContext, useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";

/* Consent is stored in localStorage (not a cookie). Essential storage needs no consent.
   Analytics loads only after the visitor chooses it. */

export const CONSENT_KEY = "zedjah-consent";
export const CONSENT_VERSION = 1;
export const GTM_ID = "GTM-TK243MQS";

export type Consent = {
  version: number;
  analytics: boolean;
  savedAt: string;
};

type ConsentContextValue = {
  consent: Consent | null;
  bannerOpen: boolean;
  save: (analytics: boolean) => void;
  openSettings: () => void;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

/* Tiny external store over localStorage, so the banner state stays in sync across tabs. */
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function readStored(): string | null {
  try {
    return window.localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

function parseConsent(raw: string | null): Consent | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Consent;
    return parsed.version === CONSENT_VERSION ? parsed : null;
  } catch {
    return null;
  }
}

/* Loads the Google Tag Manager container once, and only after analytics consent. */
let analyticsLoaded = false;
function loadAnalytics() {
  if (analyticsLoaded || typeof window === "undefined") return;
  analyticsLoaded = true;
  const w = window as unknown as { dataLayer: unknown[]; gtag: (...args: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag(...args: unknown[]) {
    w.dataLayer.push(args);
  };
  w.gtag("js", new Date());
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  const raw = useSyncExternalStore(subscribe, readStored, () => null);
  const consent = useMemo(() => parseConsent(raw), [raw]);
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    if (consent?.analytics) loadAnalytics();
  }, [consent]);

  const value = useMemo<ConsentContextValue>(
    () => ({
      consent,
      bannerOpen: consent === null || reopened,
      save(analytics) {
        const next: Consent = { version: CONSENT_VERSION, analytics, savedAt: new Date().toISOString() };
        try {
          window.localStorage.setItem(CONSENT_KEY, JSON.stringify(next));
        } catch {
          /* storage blocked: the choice applies for this page view only */
        }
        listeners.forEach((l) => l());
        setReopened(false);
        if (analytics) loadAnalytics();
      },
      openSettings() {
        setReopened(true);
      },
    }),
    [consent, reopened]
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useConsent must be used inside ConsentProvider");
  return ctx;
}
