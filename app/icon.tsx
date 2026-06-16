import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0F172A",
          borderRadius: "6px",
        }}
      >
        <div
          style={{
            fontSize: 18,
            fontWeight: 800,
            display: "flex",
            color: "#5D2BFD",
            fontFamily: "sans-serif",
          }}
        >
          LK
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
