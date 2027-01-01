import { SITE_IMAGE_COLORS, SITE_NAME } from "../constants/site";
import { SpotlightMark } from "./spotlight-mark";

export function OgImage() {
  const colors = SITE_IMAGE_COLORS;

  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 64px 0 72px",
        backgroundColor: colors.background,
        color: colors.foreground,
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: 480 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <SpotlightMark size={48} />
          <span style={{ fontSize: 31, fontWeight: 700, letterSpacing: -1 }}>{SITE_NAME}</span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 36,
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.02,
            letterSpacing: -4.5,
          }}
        >
          <span>Product tours</span>
          <span>for React.</span>
        </div>
        <span style={{ marginTop: 26, fontSize: 28, color: colors.muted }}>
          Built on Radix primitives.
        </span>
      </div>

      <div
        style={{
          display: "flex",
          position: "relative",
          width: 536,
          height: 450,
          overflow: "hidden",
          borderRadius: 28,
          backgroundColor: colors.foreground,
        }}
      >
        <div
          style={{
            display: "flex",
            position: "absolute",
            inset: "0 0 auto",
            height: 62,
            alignItems: "center",
            gap: 8,
            paddingLeft: 28,
            borderBottom: `1px solid ${colors.panelLine}`,
          }}
        >
          {[0, 1, 2].map((dot) => (
            <div
              key={dot}
              style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.panelMuted }}
            />
          ))}
        </div>

        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 62,
            bottom: 0,
            left: 0,
            width: 112,
            flexDirection: "column",
            gap: 24,
            padding: "36px 28px",
            borderRight: `1px solid ${colors.panelLine}`,
          }}
        >
          {[56, 44, 52].map((width) => (
            <div
              key={width}
              style={{ width, height: 6, borderRadius: 3, backgroundColor: colors.panelMuted }}
            />
          ))}
        </div>

        <div
          style={{
            position: "absolute",
            top: 119,
            left: 146,
            width: 106,
            height: 12,
            borderRadius: 6,
            backgroundColor: colors.panelMuted,
          }}
        />
        {[180, 246, 312, 378].map((top) => (
          <div
            key={top}
            style={{
              display: "flex",
              position: "absolute",
              top,
              left: 146,
              right: 32,
              height: 48,
              alignItems: "center",
              paddingLeft: 16,
              border: `1px solid ${colors.panelLine}`,
              borderRadius: 9,
            }}
          >
            <div
              style={{ width: 68, height: 6, borderRadius: 3, backgroundColor: colors.panelMuted }}
            />
          </div>
        ))}

        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 90,
            right: 28,
            width: 174,
            height: 64,
            alignItems: "center",
            justifyContent: "center",
            padding: 5,
            border: `2px solid ${colors.accent}`,
            borderRadius: 15,
          }}
        >
          <div
            style={{
              display: "flex",
              width: "100%",
              height: "100%",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 9,
              backgroundColor: colors.accent,
              color: colors.foreground,
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            New order
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: 177,
            right: 110,
            width: 18,
            height: 18,
            transform: "rotate(45deg)",
            borderRadius: 3,
            backgroundColor: colors.card,
          }}
        />
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 186,
            right: 28,
            width: 308,
            flexDirection: "column",
            padding: 24,
            borderRadius: 16,
            backgroundColor: colors.card,
          }}
        >
          <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.7 }}>Add an order</span>
          <span style={{ marginTop: 6, fontSize: 20, color: colors.muted }}>
            Start a new order here.
          </span>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: 21,
            }}
          >
            <span style={{ fontSize: 18, color: colors.muted }}>Step 2 of 3</span>
            <span
              style={{
                padding: "8px 17px",
                borderRadius: 8,
                backgroundColor: colors.foreground,
                color: colors.card,
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              Next
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
