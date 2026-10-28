"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import {
  MAGELLAN_PIXEL_TOKEN,
  trackMagellanLead,
  trackMagellanView,
} from "@/lib/magellan";
import { giftCards, reservations } from "@/data/content";

function isAdminPath(pathname: string) {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

export default function MagellanPixel() {
  const pathname = usePathname();
  const isFirstView = useRef(true);

  // Fire view on client-side navigations (base script handles the first load)
  useEffect(() => {
    if (isAdminPath(pathname)) return;

    if (isFirstView.current) {
      isFirstView.current = false;
      return;
    }

    trackMagellanView();
  }, [pathname]);

  // Conversion leads: Reserve a Table / Buy Gift Card outbound clicks
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (isAdminPath(window.location.pathname)) return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a");
      if (!anchor?.href) return;

      let href: string;
      try {
        href = new URL(anchor.href, window.location.origin).href;
      } catch {
        return;
      }

      if (href.startsWith(reservations.url) || href.includes("toast.app/r/")) {
        trackMagellanLead("reservation");
        return;
      }

      if (
        href.startsWith(giftCards.purchaseUrl) ||
        href.includes("/egiftcards/")
      ) {
        trackMagellanLead("gift_card");
      }
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (isAdminPath(pathname)) return null;

  return (
    <Script id="magellan-pixel" strategy="afterInteractive">{`
(function(w,d,n){
  if (w.MAI) return;
  w.MAI = w.MAI || {emit: function() {(w.MAI.q = w.MAI.q || []).push(arguments);}};
  var e = d.createElement(n);
  e.async = 1;
  e.src = 'https://cdn.mgln.ai/pixel.min.js';
  var s = d.getElementsByTagName(n)[0];
  s.parentNode.insertBefore(e, s);
})(window, document, 'script');
MAI.emit('conf', '${MAGELLAN_PIXEL_TOKEN}');
MAI.emit('view');
`}</Script>
  );
}
