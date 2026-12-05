"use client";

import { useSyncExternalStore } from "react";

// Kazakhstan moved to a single time zone (UTC+5) in March 2024.
const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Almaty",
});

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
}

const getSnapshot = () => formatter.format(Date.now());
const getServerSnapshot = () => null;

/** Merey's local time, rendered only on the client to avoid hydration mismatches. */
export function LocalTime() {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return <span className="tabular-nums">{time ?? "--:--"}</span>;
}
