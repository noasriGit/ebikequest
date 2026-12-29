"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";

export function ExpiringRetailerOffer({
  expiresAt,
  children,
}: {
  expiresAt: number;
  children: ReactNode;
}) {
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => setExpired(true), Math.max(0, expiresAt - Date.now()));
    return () => window.clearTimeout(timeout);
  }, [expiresAt]);

  return expired ? null : children;
}
