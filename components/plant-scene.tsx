"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { getPlantVisual, type PlantMode } from "@/lib/plant-visual";

const LEAF_PATH =
  "M0 0 C -16 -12 -18 -34 0 -48 C 18 -34 16 -12 0 0 Z";

const LEAVES = [
  { x: 450, y: 152, angle: -64, sign: -1, scale: 1, sway: 0.8 },
  { x: 450, y: 150, angle: 64, sign: 1, scale: 1, sway: 0.8 },
  { x: 450, y: 130, angle: -40, sign: -1, scale: 0.96, sway: 1 },
  { x: 450, y: 128, angle: 40, sign: 1, scale: 0.96, sway: 1 },
  { x: 450, y: 108, angle: -16, sign: -1, scale: 0.9, sway: 1.15 },
  { x: 450, y: 106, angle: 16, sign: 1, scale: 0.9, sway: 1.15 },
  { x: 450, y: 86, angle: 0, sign: 0, scale: 0.84, sway: 1.25 },
];

const ROOTS = [
  "M450 170 C 438 188 416 198 398 210",
  "M450 170 C 462 190 486 200 506 212",
  "M450 170 C 448 196 446 212 444 228",
  "M450 170 C 434 186 422 194 410 204",
  "M450 170 C 466 188 480 196 494 206",
  "M450 170 C 456 194 462 208 468 220",
];

const SALT = [
  { x: 362, y: 171, rx: 15, ry: 3.2 },
  { x: 394, y: 173, rx: 9, ry: 2.4 },
  { x: 424, y: 170, rx: 7, ry: 2 },
  { x: 480, y: 172, rx: 10, ry: 2.6 },
  { x: 512, y: 174, rx: 8, ry: 2.2 },
  { x: 548, y: 171, rx: 13, ry: 3 },
];

const MOTTLES = [
  { x: 246, y: 196, rx: 11, ry: 3.4, warm: 0 },
  { x: 300, y: 226, rx: 15, ry: 5, warm: 1 },
  { x: 362, y: 214, rx: 9, ry: 3, warm: 0 },
  { x: 408, y: 236, rx: 18, ry: 5.4, warm: 1 },
  { x: 470, y: 220, rx: 12, ry: 4, warm: 0 },
  { x: 528, y: 232, rx: 16, ry: 4.6, warm: 1 },
  { x: 590, y: 214, rx: 10, ry: 3.4, warm: 0 },
  { x: 646, y: 190, rx: 8, ry: 2.8, warm: 1 },
  { x: 702, y: 228, rx: 14, ry: 4.6, warm: 0 },
  { x: 340, y: 186, rx: 7, ry: 2.4, warm: 1 },
  { x: 574, y: 188, rx: 9, ry: 2.8, warm: 0 },
];

type TreeProps = {
  leafColor: string;
  leafShade: string;
  stemColor: string;
  growth: number;
  droop: number;
  sway?: number;
  animate?: boolean;
  edgeBurn?: number;
  fallKey?: number;
};

function Tree({
  leafColor,
  leafShade,
  stemColor,
  growth,
  droop,
  sway = 1,
  animate = true,
  edgeBurn = 0,
  fallKey = 0,
}: TreeProps) {
  return (
    <g
      style={
        animate
          ? {
              transform: `rotate(${droop * 12}deg) translateY(${droop * 7}px) scale(${growth})`,
              transformOrigin: "450px 170px",
              transformBox: "view-box",
              transition: "transform 520ms cubic-bezier(0.22, 1, 0.36, 1)",
            }
          : {
              transform: `scale(${growth})`,
              transformOrigin: "450px 170px",
              transformBox: "view-box",
            }
      }
    >
      <path
        d="M450 170 C 448 150 452 118 450 76"
        stroke={stemColor}
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />

      {LEAVES.map((leaf, index) => (
        <g
          key={index}
          transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.angle}) scale(${leaf.scale})`}
        >
          <g
            style={
              animate
                ? {
                    transform: `rotate(${leaf.sign * droop * 52}deg)`,
                    transformBox: "fill-box",
                    transformOrigin: "50% 100%",
                    transition:
                      "transform 520ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }
                : undefined
            }
          >
            <g
              className={animate ? "leaf-sway" : undefined}
              style={
                animate
                  ? ({
                      "--sway": sway * leaf.sway,
                      animationDuration: `${4.5 + (1 - sway) * 3}s`,
                      animationDelay: `${index * 0.35}s`,
                    } as CSSProperties)
                  : undefined
              }
            >
              <path
                d={LEAF_PATH}
                fill={index % 2 === 0 ? leafColor : leafShade}
              />
              {edgeBurn > 0.02 ? (
                <path
                  d={LEAF_PATH}
                  fill="none"
                  stroke="#9A5B33"
                  strokeWidth="3"
                  strokeLinejoin="round"
                  opacity={edgeBurn}
                />
              ) : null}
            </g>
          </g>
        </g>
      ))}

      {animate && fallKey > 0 ? (
        <g key={fallKey} className="falling-leaf">
          <path
            d={LEAF_PATH}
            transform="translate(507 106) rotate(68) scale(0.8)"
            fill={leafColor}
            opacity="0.9"
          />
        </g>
      ) : null}
    </g>
  );
}

export function PlantScene({ mode, value }: { mode: PlantMode; value: number }) {
  const visual = getPlantVisual(mode, value);
  const [fallKey, setFallKey] = useState(0);
  const prevSeverity = useRef(visual.severity);

  useEffect(() => {
    if (visual.severity === "severe" && prevSeverity.current !== "severe") {
      setFallKey((key) => key + 1);
    }
    prevSeverity.current = visual.severity;
  }, [visual.severity]);

  return (
    <div
      className="plant-scene relative mt-5 overflow-hidden rounded-2xl border border-ink/10"
      style={{ backgroundColor: "#F7F1E4" }}
    >
      <div className="relative h-[210px] sm:h-[230px]">
        <svg
          viewBox="0 0 900 240"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label={visual.aria}
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="plantSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FAF5EA" />
              <stop offset="100%" stopColor="#F0E6D1" />
            </linearGradient>
            <linearGradient id="plantSoil" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={visual.soilTop}
                style={{ transition: "stop-color 520ms ease" }}
              />
              <stop
                offset="100%"
                stopColor={visual.soilBottom}
                style={{ transition: "stop-color 520ms ease" }}
              />
            </linearGradient>
            <filter id="mottleBlur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.4" />
            </filter>
          </defs>

          <rect width="900" height="240" fill="url(#plantSky)" />

          <circle cx="360" cy="52" r="38" fill="#E7D3A8" opacity="0.45" />
          <circle cx="360" cy="52" r="24" fill="#EFDDB6" />
          <circle cx="360" cy="52" r="13" fill="#F6ECCD" />

          <path
            d="M0 170 Q 450 158 900 170 L900 240 L0 240 Z"
            fill="url(#plantSoil)"
          />
          <rect
            y="204"
            width="900"
            height="36"
            fill={visual.soilBand}
            style={{ transition: "fill 520ms ease" }}
          />
          <rect
            y="230"
            width="900"
            height="10"
            fill={visual.soilEdge}
            style={{ transition: "fill 520ms ease" }}
          />

          <g fill="#5E4633" opacity="0.28">
            <ellipse cx="210" cy="222" rx="20" ry="6" />
            <ellipse cx="330" cy="236" rx="14" ry="5" />
            <ellipse cx="620" cy="218" rx="24" ry="7" />
            <ellipse cx="730" cy="234" rx="16" ry="5" />
            <ellipse cx="120" cy="238" rx="12" ry="4" />
          </g>

          {/* จุดเหลืองจาโรไซต์ในดินเปรี้ยวจัด */}
          <g
            filter="url(#mottleBlur)"
            style={{ opacity: visual.mottle, transition: "opacity 520ms ease" }}
          >
            {MOTTLES.map((spot, index) => (
              <ellipse
                key={index}
                cx={spot.x}
                cy={spot.y}
                rx={spot.rx}
                ry={spot.ry}
                fill={spot.warm === 0 ? "#DDB246" : "#C68C3A"}
                opacity="0.8"
              />
            ))}
          </g>

          {/* ผิวดินออกขาวในดินด่าง */}
          <g
            fill="#F4EFE2"
            style={{ opacity: visual.crust, transition: "opacity 520ms ease" }}
          >
            {SALT.map((patch, index) => (
              <ellipse
                key={index}
                cx={patch.x}
                cy={patch.y}
                rx={patch.rx}
                ry={patch.ry}
              />
            ))}
          </g>

          <g
            fill="#FFFFFF"
            style={{ opacity: visual.salt, transition: "opacity 520ms ease" }}
          >
            {SALT.map((crystal, index) => (
              <ellipse
                key={index}
                cx={crystal.x}
                cy={crystal.y}
                rx={crystal.rx}
                ry={crystal.ry}
                opacity="0.9"
              />
            ))}
            {SALT.slice(0, 4).map((crystal, index) => (
              <path
                key={`crystal-${index}`}
                d="M0 -4.5 L3 0 L0 4.5 L-3 0 Z"
                transform={`translate(${crystal.x + 4} ${crystal.y - 4})`}
                opacity="0.95"
              />
            ))}
          </g>

          {/* เงาต้นไม้เต็มขนาด ให้เห็นว่าถ้าดินดีจะโตได้แค่ไหน */}
          <g opacity="0.22">
            <Tree
              leafColor="#9DAE93"
              leafShade="#93A489"
              stemColor="#8B9C81"
              growth={1}
              droop={0}
              animate={false}
            />
          </g>

          <g
            stroke={visual.rootColor}
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
            opacity={0.55 + visual.rootScale * 0.4}
            style={{
              transform: `scaleY(${visual.rootScale})`,
              transformOrigin: "450px 170px",
              transformBox: "view-box",
              transition:
                "transform 500ms cubic-bezier(0.22, 1, 0.36, 1), stroke 500ms",
            }}
          >
            {ROOTS.map((path, index) => (
              <path key={index} d={path} />
            ))}
          </g>

          <Tree
            leafColor={visual.leafColor}
            leafShade={visual.leafShade}
            stemColor={visual.stemColor}
            growth={visual.growth}
            droop={visual.droop}
            sway={visual.sway}
            edgeBurn={visual.edgeBurn}
            fallKey={fallKey}
          />
        </svg>

        <span
          className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-sm"
          style={{ backgroundColor: visual.chipBg, color: visual.chipText }}
        >
          {visual.status}
        </span>

        <span
          className="absolute right-3 top-3 rounded-full border px-2.5 py-1 text-[11px] font-semibold"
          style={{
            backgroundColor: "rgba(255, 253, 247, 0.86)",
            borderColor: "rgba(36, 49, 42, 0.14)",
            color: "#24312A",
          }}
        >
          {visual.hint}
        </span>
      </div>

      <div
        className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t px-4 py-2.5"
        style={{
          borderColor: "rgba(36, 49, 42, 0.12)",
          color: "#24312A",
        }}
      >
        <p className="text-xs leading-relaxed">{visual.caption}</p>
        <p className="text-[11px]" style={{ color: "rgba(36, 49, 42, 0.5)" }}>
          เงาจาง ๆ = ขนาดถ้าดินสมบูรณ์
        </p>
        <p
          className="w-full text-[11px] leading-relaxed"
          style={{ color: "rgba(36, 49, 42, 0.55)" }}
        >
          สีดินเป็นภาพสัญลักษณ์: เปรี้ยวจัดมีจุดเหลืองจาโรไซต์ ดินด่างและเค็มผิวดินออกขาว
        </p>
      </div>
    </div>
  );
}
