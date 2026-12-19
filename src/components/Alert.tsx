"use client";
import { Alert } from "antd";
export default function ErrorAlert({ error }: { error: unknown }) {
  return <Alert type="error" title={String(error)} />;
}
