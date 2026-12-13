import { Spin } from "antd";

export default function Loading() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <Spin
        size="large"
        description="Загружаем фильмы..."
        styles={{
          indicator: { color: "#ff4d4f" },
          description: { color: "#ff4d4f" },
        }}
      />
    </div>
  );
}
