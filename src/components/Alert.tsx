"use client";
export default function Alert({ error }: { error: unknown }) {
  return <div role="alert">{String(error)}</div>;
}
