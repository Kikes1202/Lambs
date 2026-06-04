"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
  MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

function useDockItemSize(
  mouseX: MotionValue<number>,
  baseItemSize: number,
  magnification: number,
  distance: number,
  ref: React.RefObject<HTMLDivElement | null>,
  spring: { mass: number; stiffness: number; damping: number }
) {
  const mouseDistance = useTransform(mouseX, (val) => {
    if (typeof val !== "number" || isNaN(val)) return 0;
    const rect = ref.current?.getBoundingClientRect() ?? { x: 0, width: baseItemSize };
    return val - rect.x - baseItemSize / 2;
  });

  const targetSize = useTransform(
    mouseDistance,
    [-distance, 0, distance],
    [baseItemSize, magnification, baseItemSize]
  );

  return useSpring(targetSize, spring);
}

interface DockItemProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  mouseX: MotionValue<number>;
  baseItemSize: number;
  magnification: number;
  distance: number;
  spring: { mass: number; stiffness: number; damping: number };
}

function DockItem({ icon, label, onClick, mouseX, baseItemSize, magnification, distance, spring }: DockItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isHovered = useMotionValue(0);
  const size = useDockItemSize(mouseX, baseItemSize, magnification, distance, ref, spring);
  const [showLabel, setShowLabel] = useState(false);

  useEffect(() => {
    const unsub = isHovered.on("change", (v) => setShowLabel(v === 1));
    return () => unsub();
  }, [isHovered]);

  return (
    <motion.div
      ref={ref}
      style={{
        width: size,
        height: size,
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "50%",
        background: "rgba(255,255,255,0.08)",
        border: "1px solid rgba(255,255,255,0.13)",
        backdropFilter: "blur(12px)",
        cursor: "pointer",
        flexShrink: 0,
      }}
      onHoverStart={() => isHovered.set(1)}
      onHoverEnd={() => isHovered.set(0)}
      onClick={onClick}
      tabIndex={0}
      role="button"
      aria-label={label}
    >
      <span style={{ color: "rgba(255,255,255,0.85)", display: "flex" }}>
        {icon}
      </span>

      <AnimatePresence>
        {showLabel && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: -4 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            style={{
              position: "absolute",
              top: "-34px",
              left: "50%",
              translateX: "-50%",
              whiteSpace: "nowrap",
              borderRadius: "6px",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(0,0,0,0.85)",
              backdropFilter: "blur(8px)",
              padding: "3px 10px",
              fontSize: "11px",
              fontFamily: "DM Sans, sans-serif",
              color: "rgba(255,255,255,0.8)",
              letterSpacing: "0.04em",
              pointerEvents: "none",
              zIndex: 10,
            }}
            role="tooltip"
          >
            {label}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export interface DockItemDef {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}

interface DockProps {
  items: DockItemDef[];
  spring?: { mass: number; stiffness: number; damping: number };
  magnification?: number;
  distance?: number;
  baseItemSize?: number;
}

export default function Dock({
  items,
  spring = { mass: 0.2, stiffness: 180, damping: 18 },
  magnification = 68,
  distance = 140,
  baseItemSize = 46,
}: DockProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      onMouseMove={({ clientX }) => mouseX.set(clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      style={{
        display: "inline-flex",
        alignItems: "flex-end",
        gap: "10px",
        padding: "10px 18px",
        borderRadius: "999px",
        border: "1px solid rgba(255,255,255,0.11)",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(20px)",
      }}
      role="toolbar"
      aria-label="Navigation dock"
    >
      {items.map((item, i) => (
        <DockItem
          key={i}
          icon={item.icon}
          label={item.label}
          onClick={item.onClick}
          mouseX={mouseX}
          baseItemSize={baseItemSize}
          magnification={magnification}
          distance={distance}
          spring={spring}
        />
      ))}
    </motion.div>
  );
}
