"use client";

import { createContext, useContext, useMemo, useState } from "react";

type BookingState = {
  open: boolean;
  study: string;
  urgent: boolean;
};

type BookingContextValue = {
  state: BookingState;
  openBooking: (options?: { study?: string; urgent?: boolean }) => void;
  closeBooking: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<BookingState>({ open: false, study: "", urgent: false });

  const value = useMemo<BookingContextValue>(
    () => ({
      state,
      openBooking: (options) =>
        setState({
          open: true,
          study: options?.study ?? "",
          urgent: options?.urgent ?? false,
        }),
      closeBooking: () => setState((current) => ({ ...current, open: false })),
    }),
    [state],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking debe usarse dentro de BookingProvider");
  }
  return context;
}
