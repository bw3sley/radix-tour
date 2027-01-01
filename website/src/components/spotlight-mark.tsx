import { SITE_IMAGE_COLORS } from "../constants/site";

export function SpotlightMark({ size }: { size: number }) {
  const colors = SITE_IMAGE_COLORS;
  const frame = size * 0.625;
  const corner = size * 0.1875;
  const stroke = size * 0.125;
  const target = size * 0.25;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        borderRadius: size * 0.25,
        backgroundColor: colors.foreground,
      }}
    >
      <div
        style={{
          display: "flex",
          position: "relative",
          alignItems: "center",
          justifyContent: "center",
          width: frame,
          height: frame,
        }}
      >
        {[
          { top: 0, left: 0, rotation: 0 },
          { top: 0, left: frame - corner, rotation: 90 },
          { top: frame - corner, left: frame - corner, rotation: 180 },
          { top: frame - corner, left: 0, rotation: 270 },
        ].map(({ top, left, rotation }) => (
          <div
            key={rotation}
            style={{
              position: "absolute",
              top,
              left,
              width: corner,
              height: corner,
              borderTop: `${stroke}px solid ${colors.card}`,
              borderLeft: `${stroke}px solid ${colors.card}`,
              borderTopLeftRadius: stroke * 0.75,
              transform: `rotate(${rotation}deg)`,
            }}
          />
        ))}
        <div
          style={{
            width: target,
            height: target,
            borderRadius: target / 2,
            backgroundColor: colors.accent,
          }}
        />
      </div>
    </div>
  );
}
