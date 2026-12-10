"use client";

import React, { useEffect, useRef, useState } from "react";

interface Interactive3DWheelProps {
  activeIdx: number;
  onSelectIdx: (idx: number) => void;
}

export interface HeroSlide {
  name: string;
  category: string;
  description: string;
  link: string;
  image: string;
  video: string;
  accentColor: string;
}

export const heroSlides: HeroSlide[] = [
  {
    name: "FASHION VTO",
    category: "Fashion AR",
    description: "Ultra-realistic 3D Fashion Virtual Try-On in real-time with dynamic physics, sizing precision, and body & apparel tracking.",
    link: "/tryon",
    image: "/vto_fashion.jpg",
    video: "/video/fashion_vto.mp4",
    accentColor: "#A281FF"
  },
  {
    name: "EYEWEAR VTO",
    category: "Glasses & AR Frames",
    description: "Instant facial landmark tracking allowing customers to try sunglasses, prescription eyewear, and frames with true-to-life lighting.",
    link: "/tryon",
    image: "/eyewear_vto.png",
    video: "/video/eyewear_vto.mp4",
    accentColor: "#EBBF9A"
  },
  {
    name: "WRIST VTO",
    category: "Timepieces & Bands",
    description: "Millimeter-accurate wrist tracking and high-fidelity 3D rendering for luxury watches, smartbands, and bracelets.",
    link: "/tryon",
    image: "/wrist_vto.png",
    video: "/video/wrist_vto.mp4",
    accentColor: "#EB8280"
  }
  /* Disabled temporarily for later re-activation:
  {
    name: "JEWELLERY VTO",
    category: "Luxury Accessories",
    description: "Hyper-realistic raytraced diamond reflections and precious metal rendering for rings, earrings, and pendants in real-time AR.",
    link: "/tryon",
    image: "https://cdn.sanity.io/images/qo4qejkc/production/fab4d1ba73dfc1d435ef59899-1800x1080.png",
    video: "/video/fashion_vto.mp4",
    accentColor: "#89D0FF"
  },
  {
    name: "FOOD & FURNITURE",
    category: "Spatial 3D & Living",
    description: "Scale-accurate 3D visualization and interactive AR placement for dining menus, interior furniture, and spatial room staging.",
    link: "/furniture",
    image: "https://cdn.sanity.io/images/qo4qejkc/production/d0eb6cffa0df571d01f708a31d90d7b451af6a85-1216x672.png",
    video: "/video/fashion_vto.mp4",
    accentColor: "#00FFC2"
  }
  */
];

interface Particle {
  angle: number;
  speed: number;
  radiusOffset: number;
  yOffset: number;
  size: number;
  color: string;
}

export default function Interactive3DWheel({ activeIdx, onSelectIdx }: Interactive3DWheelProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  const cardCount = heroSlides.length; // 3 active cards

  const stateRef = useRef({
    rotationAngle: Math.PI / 2 - activeIdx * (2 * Math.PI / cardCount),
    targetRotation: Math.PI / 2 - activeIdx * (2 * Math.PI / cardCount),
    isDragging: false,
    startX: 0,
    startRotation: 0,
    hoveredIdx: -1,
    lastActiveIdx: activeIdx,
    lastTime: 0,
  });

  // Preload original slide images
  useEffect(() => {
    const loadedImages = heroSlides.map(slide => {
      const img = new window.Image();
      img.src = slide.image;
      img.crossOrigin = "anonymous";
      return img;
    });
    setImages(loadedImages);
  }, []);

  // Update target rotation when slide changes externally
  useEffect(() => {
    if (stateRef.current.isDragging) return;
    const target = Math.PI / 2 - activeIdx * (2 * Math.PI / cardCount);

    // Normalize target rotation to be closest to current rotation
    let diff = target - stateRef.current.rotationAngle;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    stateRef.current.targetRotation = stateRef.current.rotationAngle + diff;
    stateRef.current.lastActiveIdx = activeIdx;
  }, [activeIdx, cardCount]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    let width = 0;
    let height = 0;

    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // Initialize particles
    const particleCount = 80;
    const particles: Particle[] = Array.from({ length: particleCount }).map(() => ({
      angle: Math.random() * Math.PI * 2,
      speed: (0.001 + Math.random() * 0.0015) * (Math.random() > 0.5 ? 1 : -1),
      radiusOffset: (Math.random() - 0.5) * 50,
      yOffset: (Math.random() - 0.5) * 60,
      size: 1 + Math.random() * 1.5,
      color: `rgba(0, 84, 250, ${0.15 + Math.random() * 0.3})`,
    }));

    // Mouse positions for hover detection
    const mouse = { x: -9999, y: -9999 };

    // 3D Orbital math setups
    const tiltX = 0.22; // tilt X axis
    const tiltZ = -0.15; // tilt Z axis
    const fov = 700;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const isMobile = width < 768;
      const centerX = isMobile ? width * 0.5 : width * 0.7;
      const centerY = isMobile ? height * 0.33 : height * 0.48;
      const radius = isMobile
        ? Math.min(width, height) * 0.42
        : Math.min(width, height) * 0.36;

      const state = stateRef.current;

      // Smooth rotation lerp
      if (!state.isDragging) {
        state.rotationAngle += (state.targetRotation - state.rotationAngle) * 0.075;
      }

      // Update particle angles
      particles.forEach(p => {
        p.angle += p.speed;
      });

      // ── DRAW PARTICLES ──
      particles.forEach(p => {
        const lx = Math.cos(p.angle) * (radius + p.radiusOffset);
        const ly = p.yOffset;
        const lz = Math.sin(p.angle) * (radius + p.radiusOffset);

        // Apply X tilt
        const ry1 = ly * Math.cos(tiltX) - lz * Math.sin(tiltX);
        const rz1 = ly * Math.sin(tiltX) + lz * Math.cos(tiltX);

        // Apply Z tilt
        const rx2 = lx * Math.cos(tiltZ) - ry1 * Math.sin(tiltZ);
        const ry2 = lx * Math.sin(tiltZ) + ry1 * Math.cos(tiltZ);

        const scale = fov / (fov + rz1);
        const px = centerX + rx2 * scale;
        const py = centerY + ry2 * scale;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, p.size * scale, 0, Math.PI * 2);
        ctx.fill();
      });

      // ── DRAW 3D ORBIT RING ──
      ctx.beginPath();
      ctx.strokeStyle = "rgba(0, 84, 250, 0.12)";
      ctx.lineWidth = 1.5;
      for (let j = 0; j <= 90; j++) {
        const theta = (j / 90) * 2 * Math.PI;
        const lx = Math.cos(theta) * radius;
        const ly = 0;
        const lz = Math.sin(theta) * radius;

        const ry1 = -lz * Math.sin(tiltX);
        const rx2 = lx * Math.cos(tiltZ) - ry1 * Math.sin(tiltZ);
        const ry2 = lx * Math.sin(tiltZ) + ry1 * Math.cos(tiltZ);
        const rz1 = lz * Math.cos(tiltX);

        const scale = fov / (fov + rz1);
        const px = centerX + rx2 * scale;
        const py = centerY + ry2 * scale;

        if (j === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // ── CALCULATE CARDS 3D COORDINATES ──
      const nodes = heroSlides.map((slide, i) => {
        const nodeAngle = i * (2 * Math.PI / cardCount) + state.rotationAngle;
        const lx = Math.cos(nodeAngle) * radius;
        const ly = 0;
        const lz = Math.sin(nodeAngle) * radius;

        // Apply X tilt
        const ry1 = -lz * Math.sin(tiltX);
        const rz1 = lz * Math.cos(tiltX);

        // Apply Z tilt
        const rx2 = lx * Math.cos(tiltZ) - ry1 * Math.sin(tiltZ);
        const ry2 = lx * Math.sin(tiltZ) + ry1 * Math.cos(tiltZ);

        const scale = fov / (fov + rz1);
        const projX = centerX + rx2 * scale;
        const projY = centerY + ry2 * scale;

        return {
          index: i,
          slide,
          projX,
          projY,
          scale,
          depth: rz1, // depth sorting value
        };
      });

      // Sort nodes back-to-front (highest depth first)
      const sortedNodes = [...nodes].sort((a, b) => b.depth - a.depth);

      // Perform hover hit testing (front nodes take priority)
      let hoveredNodeIdx = -1;
      for (let k = sortedNodes.length - 1; k >= 0; k--) {
        const node = sortedNodes[k];
        const w = (isMobile ? 95 : 155) * node.scale;
        const h = (isMobile ? 120 : 195) * node.scale;
        const hx = node.projX - w / 2;
        const hy = node.projY - h / 2;

        if (
          mouse.x >= hx &&
          mouse.x <= hx + w &&
          mouse.y >= hy &&
          mouse.y <= hy + h
        ) {
          hoveredNodeIdx = node.index;
          break;
        }
      }
      state.hoveredIdx = hoveredNodeIdx;

      // Draw sorted cards
      sortedNodes.forEach(node => {
        const i = node.index;
        const slide = node.slide;
        const w = (isMobile ? 95 : 155) * node.scale;
        const h = (isMobile ? 120 : 195) * node.scale;
        const x = node.projX - w / 2;
        const y = node.projY - h / 2;

        const isCurrent = activeIdx === i;
        const isHovered = state.hoveredIdx === i;

        // Depth scale opacity (dimmer in the back)
        const depthNorm = (node.depth + radius) / (2 * radius); // 0 (front) to 1 (back)
        let opacity = 0.35 + 0.65 * (1 - depthNorm);
        if (isCurrent) opacity = 1.0;
        else if (isHovered) opacity = Math.min(1.0, opacity + 0.25);

        ctx.save();
        ctx.globalAlpha = opacity;

        // Card Glow
        if (isCurrent) {
          ctx.shadowColor = slide.accentColor;
          ctx.shadowBlur = 24 * node.scale;
        } else if (isHovered) {
          ctx.shadowColor = slide.accentColor;
          ctx.shadowBlur = 12 * node.scale;
        }

        // Draw Card base rounded rect
        ctx.fillStyle = "rgba(10, 12, 20, 0.82)";
        ctx.strokeStyle = isCurrent
          ? slide.accentColor
          : isHovered
            ? "rgba(255, 255, 255, 0.4)"
            : "rgba(255, 255, 255, 0.12)";
        ctx.lineWidth = isCurrent ? 2.5 * node.scale : 1 * node.scale;

        ctx.beginPath();
        const r = 8 * node.scale;
        ctx.roundRect(x, y, w, h, r);
        ctx.fill();
        ctx.stroke();

        // Remove shadow for inner drawings
        ctx.shadowBlur = 0;

        // Clip and draw image in top half of card
        const imgH = h * 0.52;
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(x + 5 * node.scale, y + 5 * node.scale, w - 10 * node.scale, imgH, 6 * node.scale);
        ctx.clip();

        const img = images[i];
        if (img && img.complete && img.naturalWidth > 0) {
          const imgAspect = img.naturalWidth / img.naturalHeight;
          const containerAspect = (w - 10 * node.scale) / imgH;
          let drawW, drawH, drawX, drawY;

          if (imgAspect > containerAspect) {
            drawH = imgH;
            drawW = imgH * imgAspect;
            drawX = x + 5 * node.scale - (drawW - (w - 10 * node.scale)) / 2;
            drawY = y + 5 * node.scale;
          } else {
            drawW = w - 10 * node.scale;
            drawH = (w - 10 * node.scale) / imgAspect;
            drawX = x + 5 * node.scale;
            drawY = y + 5 * node.scale - (drawH - imgH) / 2;
          }

          ctx.drawImage(img, drawX, drawY, drawW, drawH);
        } else {
          ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
          ctx.fill();
        }
        ctx.restore();

        // ── Drawing Text Labels ──
        // Category Pill
        ctx.font = `bold ${Math.max(6.5, 7.5 * node.scale)}px "DM Mono", monospace`;
        ctx.fillStyle = slide.accentColor;
        ctx.fillText(
          slide.category.toUpperCase(),
          x + 10 * node.scale,
          y + imgH + 16 * node.scale
        );

        // Slide Title Name
        ctx.font = `900 ${Math.max(12, 17 * node.scale)}px "Bebas Neue", "Impact", sans-serif`;
        ctx.fillStyle = "#ffffff";
        ctx.fillText(
          slide.name.toUpperCase(),
          x + 10 * node.scale,
          y + imgH + 34 * node.scale
        );

        // "TRY NOW ↗"
        ctx.font = `bold ${Math.max(6.5, 8 * node.scale)}px "DM Mono", monospace`;
        ctx.fillStyle = isCurrent ? "#ffffff" : "rgba(255, 255, 255, 0.5)";
        ctx.fillText(
          "TRY NOW ↗",
          x + 10 * node.scale,
          y + h - 11 * node.scale
        );

        ctx.restore();
      });

      animFrame = requestAnimationFrame(draw);
    };

    animFrame = requestAnimationFrame(draw);

    // Event Handlers for Dragging & Snapping
    const onPointerDown = (e: PointerEvent) => {
      const clientX = e.clientX;

      // First check if clicked a card
      if (stateRef.current.hoveredIdx !== -1) {
        onSelectIdx(stateRef.current.hoveredIdx);
        return;
      }

      stateRef.current.isDragging = true;
      stateRef.current.startX = clientX;
      stateRef.current.startRotation = stateRef.current.rotationAngle;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      mouse.x = mouseX;
      mouse.y = mouseY;

      if (!stateRef.current.isDragging) return;

      const deltaX = e.clientX - stateRef.current.startX;
      const sensitivity = 0.0042;
      const nextRotation = stateRef.current.startRotation - deltaX * sensitivity;

      stateRef.current.rotationAngle = nextRotation;
      stateRef.current.targetRotation = nextRotation;
    };

    const onPointerUp = () => {
      if (!stateRef.current.isDragging) return;
      stateRef.current.isDragging = false;

      // Snap to closest slide index
      const angleStep = (2 * Math.PI) / cardCount;
      let minAngleDiff = Infinity;
      let snappedIdx = 0;

      for (let i = 0; i < cardCount; i++) {
        const snapAngle = Math.PI / 2 - i * angleStep;
        let diff = stateRef.current.rotationAngle - snapAngle;
        diff = Math.atan2(Math.sin(diff), Math.cos(diff));
        if (Math.abs(diff) < minAngleDiff) {
          minAngleDiff = Math.abs(diff);
          snappedIdx = i;
        }
      }

      onSelectIdx(snappedIdx);
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animFrame);
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [images, activeIdx, onSelectIdx, cardCount]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full select-none cursor-grab active:cursor-grabbing z-10 touch-none"
    />
  );
}
