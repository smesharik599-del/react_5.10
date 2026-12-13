"use client";

import { useState, useEffect } from "react";
import Alert from "./Alert";

export default function OfflineAlert() {
  const [isOffline, setIsOffline] = useState(false);
  useEffect(() => {
    const alert = () => {
      setIsOffline(!navigator.onLine);
    };

    alert();
    window.addEventListener("online", alert);
    window.addEventListener("offline", alert);
    return () => {
      window.removeEventListener("online", alert);
      window.removeEventListener("offline", alert);
    };
  }, []);
  if (isOffline) {
    return <Alert error="Нема инета" />;
  }
  return null;
}
