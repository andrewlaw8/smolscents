"use client";

import React from "react";
import { BRAND } from "@/config/brand";
import type { BottleShape, BottleVolumeMl } from "@/types/fragrance";

interface BottlePreviewSvgProps {
  shape: BottleShape;
  volumeMl?: BottleVolumeMl;
  customName?: string;
  dedicationLine?: string;
  formulaCode?: string;
  size?: "lg" | "md" | "sm" | "icon";
  className?: string;
}

function truncateText(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  return `${text.slice(0, maxLen - 1)}…`;
}

export function BottlePreviewSvg({
  shape,
  volumeMl = 50,
  customName,
  dedicationLine,
  formulaCode,
  size = "lg",
  className = "",
}: BottlePreviewSvgProps) {
  const showFullLabel = size === "lg" || size === "md";
  const isCustomNamed = Boolean(customName && customName.trim().length > 0);
  const displayName = (
    isCustomNamed ? customName!.trim() : BRAND.defaultCustomName
  ).toUpperCase();
  const displayDedication =
    dedicationLine && dedicationLine.trim().length > 0
      ? dedicationLine.trim().toUpperCase()
      : "";

  // Compute font sizing for the bottle label so 1..24 chars always fit cleanly
  const nameFontSize =
    displayName.length > 18 ? 7.8 : displayName.length > 13 ? 9.2 : 10.8;

  const sizeClass =
    size === "lg"
      ? "w-[220px] h-[290px]"
      : size === "md"
      ? "w-[170px] h-[225px]"
      : size === "sm"
      ? "w-[68px] h-[90px]"
      : "w-[56px] h-[74px]";

  // Geometry presets per vessel silhouette (viewBox 0 0 240 320)
  const geometry = {
    apothecary: {
      cap: { x: 96, y: 24, w: 48, h: 42, rx: 2 },
      neck: { x: 105, y: 66, w: 30, h: 16 },
      bodyPath:
        "M 105 82 C 105 94, 58 100, 58 122 L 58 278 C 58 288, 66 294, 76 294 L 164 294 C 174 294, 182 288, 182 278 L 182 122 C 182 100, 135 94, 135 82 Z",
      liquidPath:
        "M 64 134 L 176 134 L 176 276 C 176 283, 171 288, 164 288 L 76 288 C 69 288, 64 283, 64 276 Z",
      baseGlassY: 274,
      label: { x: 70, y: 146, w: 100, h: 112 },
      highlightX: 70,
      highlightY1: 124,
      highlightY2: 274,
      dipTubeY2: 282,
    },
    architectural: {
      cap: { x: 94, y: 26, w: 52, h: 42, rx: 1 },
      neck: { x: 106, y: 68, w: 28, h: 16 },
      bodyPath:
        "M 52 84 L 188 84 L 188 294 L 52 294 Z",
      liquidPath:
        "M 59 114 L 181 114 L 181 268 L 59 268 Z",
      baseGlassY: 268,
      label: { x: 68, y: 132, w: 104, h: 114 },
      highlightX: 62,
      highlightY1: 92,
      highlightY2: 286,
      dipTubeY2: 268,
    },
    slender: {
      cap: { x: 98, y: 16, w: 44, h: 46, rx: 1.5 },
      neck: { x: 107, y: 62, w: 26, h: 16 },
      bodyPath:
        "M 74 78 L 166 78 C 168 78, 170 80, 170 82 L 170 292 C 170 294, 168 296, 166 296 L 74 296 C 72 296, 70 294, 70 292 L 70 82 C 70 80, 72 78, 74 78 Z",
      liquidPath:
        "M 76 112 L 164 112 L 164 276 L 76 276 Z",
      baseGlassY: 276,
      label: { x: 78, y: 132, w: 84, h: 118 },
      highlightX: 80,
      highlightY1: 88,
      highlightY2: 286,
      dipTubeY2: 276,
    },
  }[shape];

  const labelCenterX = geometry.label.x + geometry.label.w / 2;

  return (
    <svg
      viewBox="0 0 240 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${shape} ${volumeMl}mL perfume vessel${isCustomNamed ? ` labeled ${displayName}` : ""}`}
      className={`${sizeClass} select-none ${className}`}
    >
      <defs>
        <linearGradient id={`liquid-${shape}-${size}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EFE6D5" stopOpacity="0.58" />
          <stop offset="55%" stopColor="#E6D8BE" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#D9C5A3" stopOpacity="0.52" />
        </linearGradient>
        <linearGradient id={`glass-${shape}-${size}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
          <stop offset="20%" stopColor="#FAF8F5" stopOpacity="0.18" />
          <stop offset="85%" stopColor="#E5DFD7" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      {/* Subtle architectural plinth shadow */}
      <ellipse
        cx="120"
        cy="300"
        rx={shape === "slender" ? 50 : 66}
        ry="5"
        fill="#1C1B1A"
        fillOpacity="0.06"
      />

      {/* Matte Sumi Cap */}
      <rect
        x={geometry.cap.x}
        y={geometry.cap.y}
        width={geometry.cap.w}
        height={geometry.cap.h}
        rx={geometry.cap.rx}
        fill="#1C1B1A"
      />
      {/* Cap specular edge */}
      <line
        x1={geometry.cap.x + 6}
        y1={geometry.cap.y + 4}
        x2={geometry.cap.x + 6}
        y2={geometry.cap.y + geometry.cap.h - 4}
        stroke="#FAF8F5"
        strokeOpacity="0.18"
        strokeWidth="1"
      />

      {/* Brushed Champagne Collar / Atomizer Neck */}
      <rect
        x={geometry.neck.x}
        y={geometry.neck.y}
        width={geometry.neck.w}
        height={geometry.neck.h}
        fill="#EDE6DA"
        stroke="#1C1B1A"
        strokeWidth="1.1"
      />
      <line
        x1={geometry.neck.x}
        y1={geometry.neck.y + 5}
        x2={geometry.neck.x + geometry.neck.w}
        y2={geometry.neck.y + 5}
        stroke="#C5A059"
        strokeWidth="1"
      />

      {/* Dip Tube (subtle internal glass stem) */}
      <line
        x1="120"
        y1={geometry.neck.y + geometry.neck.h}
        x2="120"
        y2={geometry.dipTubeY2}
        stroke="#1C1B1A"
        strokeOpacity="0.15"
        strokeWidth="1.2"
      />

      {/* Perfume Liquid Fill */}
      <path
        d={geometry.liquidPath}
        fill={`url(#liquid-${shape}-${size})`}
      />

      {/* Liquid meniscus line */}
      <line
        x1={shape === "slender" ? 76 : shape === "architectural" ? 59 : 64}
        y1={shape === "apothecary" ? 134 : shape === "architectural" ? 114 : 112}
        x2={shape === "slender" ? 164 : shape === "architectural" ? 181 : 176}
        y2={shape === "apothecary" ? 134 : shape === "architectural" ? 114 : 112}
        stroke="#C5A059"
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />

      {/* Thick optical glass base divider */}
      <line
        x1={shape === "slender" ? 73 : shape === "architectural" ? 54 : 62}
        y1={geometry.baseGlassY}
        x2={shape === "slender" ? 167 : shape === "architectural" ? 186 : 178}
        y2={geometry.baseGlassY}
        stroke="#1C1B1A"
        strokeOpacity="0.16"
        strokeWidth="0.9"
      />

      {/* Glass Body Outline & Subtle Translucent Sheen */}
      <path
        d={geometry.bodyPath}
        fill={`url(#glass-${shape}-${size})`}
        stroke="#1C1B1A"
        strokeWidth="1.25"
        strokeLinejoin="miter"
      />

      {/* Vertical Glass Refraction Highlights */}
      <line
        x1={geometry.highlightX}
        y1={geometry.highlightY1}
        x2={geometry.highlightX}
        y2={geometry.highlightY2}
        stroke="#FFFFFF"
        strokeOpacity="0.72"
        strokeWidth="1.5"
      />
      {shape === "slender" && (
        <>
          <line
            x1="92"
            y1="84"
            x2="92"
            y2="290"
            stroke="#1C1B1A"
            strokeOpacity="0.06"
            strokeWidth="0.75"
          />
          <line
            x1="148"
            y1="84"
            x2="148"
            y2="290"
            stroke="#1C1B1A"
            strokeOpacity="0.06"
            strokeWidth="0.75"
          />
        </>
      )}

      {/* Authentic Washi Apothecary Paper Label */}
      <g>
        <rect
          x={geometry.label.x}
          y={geometry.label.y}
          width={geometry.label.w}
          height={geometry.label.h}
          rx="1"
          fill="#FAF8F5"
          stroke="#DDD5C9"
          strokeWidth="0.9"
        />

        {showFullLabel ? (
          <>
            {/* Inner Hairline Frame */}
            <rect
              x={geometry.label.x + 4}
              y={geometry.label.y + 4}
              width={geometry.label.w - 8}
              height={geometry.label.h - 8}
              fill="none"
              stroke="#E5DFD7"
              strokeWidth="0.6"
            />

            {/* Brand Mark */}
            <text
              x={labelCenterX}
              y={geometry.label.y + 18}
              textAnchor="middle"
              fill="#1C1B1A"
              fontSize="6.5"
              letterSpacing="2.2"
              style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
            >
              {BRAND.name}
            </text>

            {/* Spec Line */}
            <text
              x={labelCenterX}
              y={geometry.label.y + 29}
              textAnchor="middle"
              fill="#6E6A65"
              fontSize="5.4"
              letterSpacing="1.1"
              style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
            >
              {formulaCode
                ? `${formulaCode} · ${BRAND.concentrationLabel}`
                : BRAND.concentrationLabel}
            </text>

            <line
              x1={geometry.label.x + 12}
              y1={geometry.label.y + 36}
              x2={geometry.label.x + geometry.label.w - 12}
              y2={geometry.label.y + 36}
              stroke="#E5DFD7"
              strokeWidth="0.7"
            />

            {/* Custom Fragrance Name */}
            <text
              x={labelCenterX}
              y={geometry.label.y + (displayDedication ? 57 : 63)}
              textAnchor="middle"
              fill={isCustomNamed ? "#1C1B1A" : "#6E6A65"}
              fontSize={shape === "slender" ? Math.min(nameFontSize, 8.6) : nameFontSize}
              letterSpacing="1.1"
              fontWeight="500"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              {truncateText(displayName, shape === "slender" ? 15 : 22)}
            </text>

            {/* Optional Dedication / Subtitle */}
            {displayDedication && (
              <text
                x={labelCenterX}
                y={geometry.label.y + 72}
                textAnchor="middle"
                fill="#6E6A65"
                fontSize="5.1"
                letterSpacing="0.9"
                style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
              >
                {truncateText(displayDedication, shape === "slender" ? 18 : 26)}
              </text>
            )}

            {/* Bottom Rule */}
            <line
              x1={geometry.label.x + 12}
              y1={geometry.label.y + geometry.label.h - 24}
              x2={geometry.label.x + geometry.label.w - 12}
              y2={geometry.label.y + geometry.label.h - 24}
              stroke="#E5DFD7"
              strokeWidth="0.7"
            />

            {/* Concentration & Volume */}
            <text
              x={labelCenterX}
              y={geometry.label.y + geometry.label.h - 11}
              textAnchor="middle"
              fill="#1C1B1A"
              fontSize="5.4"
              letterSpacing="1.2"
              style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
            >
              {`${BRAND.eauDeParfumLabel} · ${volumeMl}ML`}
            </text>
          </>
        ) : (
          /* Minimalist micro-label lines for compact thumbnails */
          <>
            <line
              x1={geometry.label.x + 16}
              y1={geometry.label.y + 28}
              x2={geometry.label.x + geometry.label.w - 16}
              y2={geometry.label.y + 28}
              stroke="#1C1B1A"
              strokeOpacity="0.5"
              strokeWidth="1.4"
            />
            <line
              x1={geometry.label.x + 22}
              y1={geometry.label.y + 44}
              x2={geometry.label.x + geometry.label.w - 22}
              y2={geometry.label.y + 44}
              stroke="#6E6A65"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
            <line
              x1={geometry.label.x + 26}
              y1={geometry.label.y + geometry.label.h - 22}
              x2={geometry.label.x + geometry.label.w - 26}
              y2={geometry.label.y + geometry.label.h - 22}
              stroke="#C5A059"
              strokeOpacity="0.7"
              strokeWidth="1"
            />
          </>
        )}
      </g>
    </svg>
  );
}
