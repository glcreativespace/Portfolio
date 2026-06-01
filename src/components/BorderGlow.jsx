// ============================================================
//  BORDER GLOW COMPONENT
//  ============================================================
//  A proximity-aware glowing border effect. The glow follows
//  your cursor as it moves near the edges of the component,
//  giving cards and sections a warm, living feel.
//
//  HOW TO USE IT — wrap any content like this:
//
//    <BorderGlow>
//      <div style={{ padding: '2rem' }}>
//        <h2>Your Content</h2>
//      </div>
//    </BorderGlow>
//
//  CUSTOMIZABLE PROPS:
//   - glowColor       → RGB values for the core glow color
//                        default: your terracotta accent
//   - colors          → Array of colors blended along the border
//                        default: earthy terracotta → gold → muted sage
//   - edgeSensitivity → How many px from the edge triggers the glow
//   - glowRadius      → How wide the glow spreads (in px)
//   - glowIntensity   → 0.0 to 1.0 — how bright the glow is
//   - coneSpread      → Width of the glow "cone" (degrees)
//   - borderRadius    → Corner radius of the glowing border
//   - animated        → true = glow pulses on its own even without hover
//   - backgroundColor → Fill color of the card/container
// ============================================================

import React, { useRef, useCallback } from "react";

export default function BorderGlow({
  children,

  // --- Color defaults tuned to your portfolio palette ---
  // Primary glow: your warm terracotta (CSS var --color-accent = #c8956c)
  glowColor = "200 149 108",
  // Colors that blend along the border edge: terracotta → gold → muted amber
  colors = ["#c8956c", "#d4a96a", "#a07050", "#e8b99a"],
  // Background: slightly lighter than --color-bg-2 so cards stand out
  backgroundColor = "#1e1a15",

  // --- Behavior ---
  edgeSensitivity = 30, // px from edge where glow activates
  glowRadius = 44, // px spread of the glow arc
  glowIntensity = 0.9, // brightness (0–1)
  coneSpread = 28, // angular width of the glow cone
  borderRadius = 14, // corner rounding in px
  animated = false, // whether to pulse without hover
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);
  const stateRef = useRef({
    mouseX: 0,
    mouseY: 0,
    isNear: false,
    currentAngle: 0,
    animatedAngle: 0,
  });

  // ---- Parse a CSS hex color into [r, g, b] ----
  const hexToRgb = (hex) => {
    const h = hex.replace("#", "");
    const full =
      h.length === 3
        ? h
            .split("")
            .map((c) => c + c)
            .join("")
        : h;
    const n = parseInt(full, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };

  // ---- Draw a single frame of the glow arc onto the canvas ----
  const drawGlow = useCallback(
    (angle, intensity) => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      const { width, height } = container.getBoundingClientRect();
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, width, height);

      if (intensity <= 0) return;

      // The perimeter path (same shape as the border-radius of the container)
      const r = borderRadius;

      // Map the angle (0–360) to a point on the perimeter of the rounded rect.
      // We split the perimeter into 4 sides + 4 corners.
      const perimeterPoint = (deg) => {
        const totalPerim = 2 * (width + height) - 8 * r + 2 * Math.PI * r;
        let dist = ((deg / 360) * totalPerim + totalPerim) % totalPerim;

        // Walk the perimeter: top, top-right corner, right, etc.
        const segments = [
          { len: width - 2 * r, fn: (d) => [r + d, 0] },
          {
            len: (Math.PI / 2) * r,
            fn: (d) => {
              const a = -Math.PI / 2 + d / r;
              return [width - r + Math.cos(a) * r, r + Math.sin(a) * r];
            },
          },
          { len: height - 2 * r, fn: (d) => [width, r + d] },
          {
            len: (Math.PI / 2) * r,
            fn: (d) => {
              const a = 0 + d / r;
              return [
                width - r + Math.cos(a) * r,
                height - r + Math.sin(a) * r,
              ];
            },
          },
          { len: width - 2 * r, fn: (d) => [width - r - d, height] },
          {
            len: (Math.PI / 2) * r,
            fn: (d) => {
              const a = Math.PI / 2 + d / r;
              return [r + Math.cos(a) * r, height - r + Math.sin(a) * r];
            },
          },
          { len: height - 2 * r, fn: (d) => [0, height - r - d] },
          {
            len: (Math.PI / 2) * r,
            fn: (d) => {
              const a = Math.PI + d / r;
              return [r + Math.cos(a) * r, r + Math.sin(a) * r];
            },
          },
        ];

        for (const seg of segments) {
          if (dist <= seg.len) return seg.fn(dist);
          dist -= seg.len;
        }
        return [r, 0];
      };

      // Number of "spark" points that make up the glow arc
      const steps = 60;
      const halfCone = coneSpread / 2;

      for (let i = 0; i <= steps; i++) {
        const t = i / steps; // 0 to 1 along the arc
        const deg = angle - halfCone + t * coneSpread;
        const [x, y] = perimeterPoint(deg);

        // Color: lerp through the colors array
        const colorIndex = t * (colors.length - 1);
        const ci = Math.floor(colorIndex);
        const cf = colorIndex - ci;
        const c1 = hexToRgb(colors[ci]);
        const c2 = hexToRgb(colors[Math.min(ci + 1, colors.length - 1)]);
        const rgb = c1.map((v, k) => Math.round(v + (c2[k] - v) * cf));

        // Opacity peaks at center of the cone, fades to edges
        const edgeFade = Math.sin(t * Math.PI);
        const alpha = intensity * glowIntensity * edgeFade * 0.85;

        // Draw a radial gradient "spark" at this perimeter point
        const grad = ctx.createRadialGradient(x, y, 0, x, y, glowRadius);
        grad.addColorStop(0, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha})`);
        grad.addColorStop(
          0.4,
          `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha * 0.4})`,
        );
        grad.addColorStop(1, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0)`);

        ctx.beginPath();
        ctx.arc(x, y, glowRadius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }
    },
    [colors, glowRadius, glowIntensity, coneSpread, borderRadius],
  );

  // ---- Convert mouse x,y inside the element to a perimeter angle ----
  const getAngle = useCallback((x, y, width, height) => {
    // Normalize to -0.5..0.5 range centered on the element
    const nx = x / width - 0.5;
    const ny = y / height - 0.5;
    // atan2 gives us a radian angle; convert to degrees 0–360
    return ((Math.atan2(ny, nx) * 180) / Math.PI + 360 + 90) % 360;
  }, []);

  // ---- Mouse move handler ----
  const handleMouseMove = useCallback(
    (e) => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const { width, height } = rect;

      // Check if the cursor is near any edge
      const nearLeft = x < edgeSensitivity;
      const nearRight = x > width - edgeSensitivity;
      const nearTop = y < edgeSensitivity;
      const nearBottom = y > height - edgeSensitivity;
      const isNear = nearLeft || nearRight || nearTop || nearBottom;

      stateRef.current.isNear = isNear;
      stateRef.current.mouseX = x;
      stateRef.current.mouseY = y;
      stateRef.current.currentAngle = getAngle(x, y, width, height);

      if (isNear) {
        drawGlow(stateRef.current.currentAngle, 1);
      } else {
        drawGlow(0, 0);
      }
    },
    [edgeSensitivity, getAngle, drawGlow],
  );

  const handleMouseLeave = useCallback(() => {
    stateRef.current.isNear = false;
    drawGlow(0, 0);
  }, [drawGlow]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        position: "relative",
        borderRadius: `${borderRadius}px`,
        background: backgroundColor,
        // Subtle permanent border so the card is always defined
        border: "1px solid rgba(200, 149, 108, 0.12)",
        overflow: "hidden",
        // Smooth appearance
        transition: "border-color 0.3s ease",
      }}
    >
      {/* The canvas sits on top as a pointer-events-none overlay */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 10,
          borderRadius: `${borderRadius}px`,
        }}
      />

      {/* Your actual content goes here */}
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}
