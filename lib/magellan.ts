export const MAGELLAN_PIXEL_TOKEN =
  process.env.NEXT_PUBLIC_MAGELLAN_PIXEL_TOKEN?.trim() ||
  "01a1efb259e67f7a89b368e3f014a991";

export type MagellanLeadType = "reservation" | "gift_card";

declare global {
  interface Window {
    MAI?: {
      emit: (...args: unknown[]) => void;
      q?: unknown[];
    };
  }
}

export function trackMagellanView() {
  if (typeof window === "undefined") return;
  window.MAI?.emit("view");
}

export function trackMagellanLead(type: MagellanLeadType) {
  if (typeof window === "undefined") return;
  window.MAI?.emit("lead", 0, "USD", {
    id: type,
    type,
    category: type === "reservation" ? "reservations" : "gift-cards",
    quantity: 1,
  });
}
