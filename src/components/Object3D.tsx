import { useRef, useState } from "react";

/**
 * Objet 3D en CSS 3D : construit avec des formes de base (cylindres, cônes,
 * sphères) et tournant à la souris. Aucune dépendance externe.
 */
export function Object3D({
  kind,
  color = "#B79552",
  size = 120,
}: {
  kind: string;
  color?: string;
  size?: number;
}) {
  const [rot, setRot] = useState({ x: -15, y: 25 });
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });

  const onDown = (e: React.PointerEvent) => {
    dragging.current = true;
    last.current = { x: e.clientX, y: e.clientY };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const dx = e.clientX - last.current.x;
    const dy = e.clientY - last.current.y;
    last.current = { x: e.clientX, y: e.clientY };
    setRot((r) => ({ x: r.x - dy * 0.5, y: r.y + dx * 0.5 }));
  };
  const onUp = () => {
    dragging.current = false;
  };

  const s = size;
  const dark = "#35151D";

  // Formes selon l'objet
  const shapes: React.ReactNode[] = [];

  if (kind === "telephone") {
    shapes.push(
      <div
        key="base"
        className="absolute left-1/2 top-1/2"
        style={{
          width: s * 0.9,
          height: s * 0.35,
          background: `linear-gradient(180deg, ${color}, ${dark})`,
          borderRadius: "12px",
          transform: `translate(-50%,-50%) translateZ(0)`,
          boxShadow: "0 10px 30px rgba(0,0,0,.4)",
        }}
      />,
      <div
        key="disc"
        className="absolute left-1/2 top-1/2 rounded-full"
        style={{
          width: s * 0.55,
          height: s * 0.55,
          background: `radial-gradient(circle, ${color}, ${dark})`,
          transform: `translate(-50%,-50%) translateZ(20px)`,
        }}
      />,
      <div
        key="horn"
        className="absolute left-1/2 top-1/2"
        style={{
          width: s * 0.7,
          height: s * 0.12,
          background: color,
          borderRadius: "20px",
          transform: `translate(-50%,-50%) translateZ(40px) rotateX(20deg)`,
        }}
      />
    );
  } else if (kind === "machine") {
    shapes.push(
      <div
        key="body"
        className="absolute left-1/2 top-1/2"
        style={{
          width: s * 0.8,
          height: s * 0.5,
          background: `linear-gradient(180deg, ${color}, ${dark})`,
          borderRadius: "8px",
          transform: `translate(-50%,-50%)`,
          boxShadow: "0 10px 30px rgba(0,0,0,.4)",
        }}
      />,
      ...Array.from({ length: 3 }).map((_, r) =>
        Array.from({ length: 6 }).map((_, c) => (
          <div
            key={`k-${r}-${c}`}
            className="absolute rounded-full"
            style={{
              width: s * 0.08,
              height: s * 0.08,
              background: "#F3EBDD",
              left: `calc(50% - ${s * 0.3}px + ${c * s * 0.12}px)`,
              top: `calc(50% - ${s * 0.15}px + ${r * s * 0.12}px)`,
              transform: `translateZ(30px)`,
            }}
          />
        ))
      )
    );
  } else if (kind === "radio") {
    shapes.push(
      <div
        key="box"
        className="absolute left-1/2 top-1/2"
        style={{
          width: s * 0.9,
          height: s * 0.6,
          background: `linear-gradient(180deg, ${color}, ${dark})`,
          borderRadius: "10px",
          transform: `translate(-50%,-50%)`,
          boxShadow: "0 10px 30px rgba(0,0,0,.4)",
        }}
      />,
      <div
        key="grill"
        className="absolute left-1/2 top-1/2"
        style={{
          width: s * 0.4,
          height: s * 0.4,
          background: `repeating-linear-gradient(90deg, ${dark} 0 3px, ${color} 3px 6px)`,
          borderRadius: "6px",
          transform: `translate(-50%,-50%) translateZ(25px)`,
        }}
      />,
      <div
        key="knob"
        className="absolute rounded-full"
        style={{
          width: s * 0.12,
          height: s * 0.12,
          background: color,
          left: `calc(50% + ${s * 0.2}px)`,
          top: `calc(50% - ${s * 0.15}px)`,
          transform: `translateZ(30px)`,
        }}
      />
    );
  } else if (kind === "gramophone") {
    shapes.push(
      <div
        key="base"
        className="absolute left-1/2 top-1/2"
        style={{
          width: s * 0.7,
          height: s * 0.2,
          background: `linear-gradient(180deg, ${color}, ${dark})`,
          borderRadius: "6px",
          transform: `translate(-50%,-50%) translateY(${s * 0.25}px)`,
        }}
      />,
      <div
        key="horn"
        className="absolute left-1/2 top-1/2"
        style={{
          width: s * 0.7,
          height: s * 0.7,
          background: `radial-gradient(circle at 30% 30%, ${color}, ${dark})`,
          borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
          clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
          transform: `translate(-50%,-50%) translateY(-${s * 0.15}px) translateZ(20px)`,
        }}
      />
    );
  } else if (kind === "tournedisque") {
    shapes.push(
      <div
        key="base"
        className="absolute left-1/2 top-1/2"
        style={{
          width: s * 0.9,
          height: s * 0.25,
          background: `linear-gradient(180deg, ${color}, ${dark})`,
          borderRadius: "8px",
          transform: `translate(-50%,-50%) translateY(${s * 0.2}px)`,
        }}
      />,
      <div
        key="disc"
        className="absolute left-1/2 top-1/2 rounded-full"
        style={{
          width: s * 0.75,
          height: s * 0.75,
          background: `repeating-radial-gradient(circle, ${dark} 0 2px, #1a0a0e 2px 4px)`,
          transform: `translate(-50%,-50%) rotateX(70deg) translateZ(20px)`,
          boxShadow: "0 0 20px rgba(0,0,0,.5)",
        }}
      />
    );
  } else if (kind === "cassette") {
    shapes.push(
      <div
        key="shell"
        className="absolute left-1/2 top-1/2"
        style={{
          width: s * 0.9,
          height: s * 0.55,
          background: `linear-gradient(180deg, ${color}, ${dark})`,
          borderRadius: "8px",
          transform: `translate(-50%,-50%)`,
          boxShadow: "0 10px 30px rgba(0,0,0,.4)",
        }}
      />,
      <div
        key="window"
        className="absolute left-1/2 top-1/2"
        style={{
          width: s * 0.5,
          height: s * 0.2,
          background: "#F3EBDD",
          borderRadius: "4px",
          transform: `translate(-50%,-50%) translateZ(25px)`,
        }}
      />,
      <div
        key="reel1"
        className="absolute rounded-full"
        style={{
          width: s * 0.12,
          height: s * 0.12,
          background: dark,
          left: `calc(50% - ${s * 0.15}px)`,
          top: "50%",
          transform: `translate(-50%,-50%) translateZ(30px)`,
        }}
      />,
      <div
        key="reel2"
        className="absolute rounded-full"
        style={{
          width: s * 0.12,
          height: s * 0.12,
          background: dark,
          left: `calc(50% + ${s * 0.15}px)`,
          top: "50%",
          transform: `translate(-50%,-50%) translateZ(30px)`,
        }}
      />
    );
  } else if (kind === "horloge") {
    shapes.push(
      <div
        key="face"
        className="absolute left-1/2 top-1/2 rounded-full"
        style={{
          width: s * 0.8,
          height: s * 0.8,
          background: `radial-gradient(circle, #F3EBDD, ${color})`,
          border: `4px solid ${dark}`,
          transform: `translate(-50%,-50%)`,
          boxShadow: "0 10px 30px rgba(0,0,0,.4)",
        }}
      />,
      <div
        key="h1"
        className="absolute left-1/2 top-1/2"
        style={{
          width: 3,
          height: s * 0.25,
          background: dark,
          transformOrigin: "bottom center",
          transform: `translate(-50%,-100%) translateZ(20px) rotate(45deg)`,
        }}
      />,
      <div
        key="h2"
        className="absolute left-1/2 top-1/2"
        style={{
          width: 2,
          height: s * 0.35,
          background: dark,
          transformOrigin: "bottom center",
          transform: `translate(-50%,-100%) translateZ(20px) rotate(150deg)`,
        }}
      />
    );
  } else {
    // projecteur
    shapes.push(
      <div
        key="body"
        className="absolute left-1/2 top-1/2"
        style={{
          width: s * 0.7,
          height: s * 0.7,
          background: `radial-gradient(circle at 40% 40%, ${color}, ${dark})`,
          borderRadius: "50%",
          transform: `translate(-50%,-50%)`,
          boxShadow: "0 10px 30px rgba(0,0,0,.4)",
        }}
      />,
      <div
        key="lens"
        className="absolute left-1/2 top-1/2 rounded-full"
        style={{
          width: s * 0.3,
          height: s * 0.3,
          background: `radial-gradient(circle, #fff, ${color})`,
          transform: `translate(-50%,-50%) translateZ(40px)`,
          boxShadow: `0 0 40px ${color}`,
        }}
      />,
      <div
        key="reel"
        className="absolute rounded-full"
        style={{
          width: s * 0.4,
          height: s * 0.4,
          border: `4px solid ${color}`,
          left: `calc(50% + ${s * 0.35}px)`,
          top: "50%",
          transform: `translate(-50%,-50%) translateZ(10px)`,
        }}
      />
    );
  }

  return (
    <div
      className="relative cursor-grab active:cursor-grabbing"
      style={{ width: s, height: s, perspective: 800 }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      role="img"
      aria-label={`Objet 3D : ${kind}`}
    >
      <div
        className="relative h-full w-full"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
          transition: dragging.current ? "none" : "transform .3s ease-out",
        }}
      >
        {shapes}
      </div>
    </div>
  );
}