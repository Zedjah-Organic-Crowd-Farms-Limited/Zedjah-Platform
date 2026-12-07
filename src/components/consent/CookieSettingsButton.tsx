"use client";

import { useConsent } from "./ConsentProvider";

/* Footer control: reopens the cookie choices at any time. */
export default function CookieSettingsButton({ className }: { className?: string }) {
  const { openSettings } = useConsent();
  return (
    <button type="button" className={className} onClick={openSettings} id="cookie-settings">
      Cookie settings
    </button>
  );
}
