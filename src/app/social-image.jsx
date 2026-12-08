import { ImageResponse } from "next/og";

const waveformHeights = [42, 76, 112, 150, 102, 168, 126, 86, 138, 72, 44];

export function createSocialImage(size, content) {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          background: "#FBFFEE",
          color: "#1E1E1E",
          padding: "64px 68px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -130,
            display: "flex",
            width: 520,
            height: 520,
            borderRadius: 260,
            background: "#FDC425",
            opacity: 0.2,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -250,
            left: -150,
            display: "flex",
            width: 540,
            height: 540,
            borderRadius: 270,
            background: "#FFD971",
            opacity: 0.22,
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: 720,
            height: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              borderRadius: 999,
              background: "#FFF3C4",
              color: "#8A5A00",
              padding: "12px 22px",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 2,
            }}
          >
            {content.eyebrow}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 66,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2.5,
            }}
          >
            {content.headline}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              color: "#514E46",
              fontSize: 27,
              lineHeight: 1.35,
            }}
          >
            {content.subline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: 330,
            height: 410,
            marginLeft: "auto",
            border: "3px solid #FDC425",
            borderRadius: 42,
            background: "rgba(255, 255, 255, 0.86)",
            boxShadow: "0 24px 70px rgba(138, 90, 0, 0.14)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 86,
              height: 86,
              borderRadius: 43,
              background: "#FDC425",
              color: "white",
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            {content.badge}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: 180,
              marginTop: 18,
              gap: 8,
            }}
          >
            {waveformHeights.map((height, index) => (
              <div
                key={`${height}-${index}`}
                style={{
                  display: "flex",
                  width: 10,
                  height,
                  borderRadius: 8,
                  background: index % 2 === 0 ? "#E99B14" : "#FDC425",
                }}
              />
            ))}
          </div>
          <div
            style={{
              display: "flex",
              color: "#8A5A00",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {content.action}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
