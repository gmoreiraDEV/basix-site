"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";

const VIEW_WIDTH = 700;
const TRACK_COUNT = 12;
const LUT_SAMPLES = 320;
const MORPH_START = 0.48;
const MORPH_END = 0.52;
const MORPH_SECONDS = 0.52;
const TRAIL_LENGTH = 0.055;

const CONVERGENCE_CONFIG = {
  tracks: { desktop: 12, tablet: 8, mobile: 6, convergenceSpread: 9 },
  particles: { desktop: 18, tablet: 12, mobile: 8, durationMin: 10, durationMax: 15, trailLength: TRAIL_LENGTH, dotRadius: 4.8, haloRadius: 35 },
  morph: { duration: MORPH_SECONDS, dotExpansion: 1.8, iconInitialScale: 0.6, haloOpacity: 0.25 },
  icons: { surfaceSize: 56, surfaceRadius: 12, borderOpacity: 0.35 },
} as const;

type Point = { x: number; y: number };
type LayoutMode = "desktop" | "tablet" | "mobile";
type Curve = { index: number; d: string; start: Point; controlA: Point; controlB: Point; center: Point; outputControl: Point; end: Point; depth: "foreground" | "midground" | "background" };
type ParticleSpec = { curveIndex: number; duration: number; phase: number; icon: number };
type ParticleElements = {
  group: SVGGElement;
  dot: SVGCircleElement;
  icon: SVGGElement;
  iconInner: SVGGElement;
  halo: SVGCircleElement;
  trail: SVGPathElement;
  gradient: SVGLinearGradientElement;
};
type ParticleRuntime = { spec: ParticleSpec; elements: ParticleElements; lut: Point[]; head: Point; tail: Point };

function setParticleElement<K extends keyof ParticleElements>(
  elements: Array<Partial<ParticleElements>>,
  index: number,
  key: K,
  node: ParticleElements[K] | null,
) {
  if (node) elements[index] = { ...elements[index], [key]: node };
}

function smoothstep(edge0: number, edge1: number, value: number) {
  const normalized = Math.max(0, Math.min(1, (value - edge0) / (edge1 - edge0)));
  return normalized * normalized * (3 - 2 * normalized);
}

function sampleLut(lut: Point[], progress: number, output: Point) {
  const normalized = Math.max(0, Math.min(1, progress));
  const position = normalized * (lut.length - 1);
  const index = Math.floor(position);
  const fraction = position - index;
  const a = lut[index];
  const b = lut[Math.min(index + 1, lut.length - 1)];
  output.x = a.x + (b.x - a.x) * fraction;
  output.y = a.y + (b.y - a.y) * fraction;
  return output;
}

function makeCurve(index: number, viewHeight: number): Curve {
  const centerX = VIEW_WIDTH * 0.5;
  const centerY = viewHeight * 0.5;
  const normalized = (index / (TRACK_COUNT - 1)) * 2 - 1;
  const inputY = centerY + normalized * viewHeight * 0.45;
  const convergenceY = centerY + normalized * CONVERGENCE_CONFIG.tracks.convergenceSpread + Math.sin(index * 0.83) * 1.1;
  const outputY = centerY + normalized * viewHeight * 0.405 + Math.sin(index * 1.7) * 5.2;
  const start = { x: -22, y: inputY };
  const controlA = { x: VIEW_WIDTH * 0.205, y: inputY };
  const center = { x: centerX, y: convergenceY };
  const controlB = { x: centerX + 100, y: convergenceY };
  const incomingControl = { x: centerX - 100, y: convergenceY };
  const outputControl = { x: VIEW_WIDTH * 0.805, y: outputY };
  const end = { x: VIEW_WIDTH + 22, y: outputY };
  const d = [
    `M ${start.x} ${start.y}`,
    `C ${controlA.x} ${controlA.y} ${incomingControl.x} ${center.y} ${center.x} ${center.y}`,
    `C ${center.x + (controlB.x - center.x)} ${center.y} ${outputControl.x} ${outputControl.y} ${end.x} ${end.y}`,
  ].join(" ");
  const depth: Curve["depth"] = index % 4 === 0 ? "foreground" : index % 2 === 0 ? "midground" : "background";
  return { index, d, start, controlA, controlB, center, outputControl, end, depth };
}

function getTrackSelection(mode: LayoutMode) {
  if (mode === "mobile") return [0, 2, 4, 7, 9, 11];
  if (mode === "tablet") return [0, 1, 3, 4, 6, 7, 9, 11];
  return Array.from({ length: TRACK_COUNT }, (_, index) => index);
}

function getParticleCount(mode: LayoutMode) {
  return CONVERGENCE_CONFIG.particles[mode];
}

function getInitialLayout(): { mode: LayoutMode; height: number; markerScale: number } {
  const width = typeof window === "undefined" ? 1280 : window.innerWidth;
  const mode: LayoutMode = width <= 760 ? "mobile" : width <= 1024 ? "tablet" : "desktop";
  return { mode, height: 490, markerScale: 1 };
}

function buildParticleSpecs(trackIndices: number[], count: number): ParticleSpec[] {
  return Array.from({ length: count }, (_, index) => {
    const rawDuration = 10 + ((index * 37 + 13) % 50) / 10;
    const duration = Math.min(CONVERGENCE_CONFIG.particles.durationMax, Math.max(CONVERGENCE_CONFIG.particles.durationMin, rawDuration));
    const phase = (MORPH_START + 1 - (index + 0.5) / count) % 1;
    return {
      curveIndex: trackIndices[(index * 5) % trackIndices.length],
      duration,
      phase,
      icon: (index * 5 + 1) % 6,
    };
  });
}

function cubicPoint(start: Point, controlA: Point, controlB: Point, end: Point, t: number): Point {
  const inverse = 1 - t;
  return {
    x: inverse ** 3 * start.x + 3 * inverse ** 2 * t * controlA.x + 3 * inverse * t ** 2 * controlB.x + t ** 3 * end.x,
    y: inverse ** 3 * start.y + 3 * inverse ** 2 * t * controlA.y + 3 * inverse * t ** 2 * controlB.y + t ** 3 * end.y,
  };
}

function approximateCurvePoint(curve: Curve, progress: number): Point {
  if (progress <= 0.5) {
    return cubicPoint(curve.start, curve.controlA, curve.controlB, curve.center, progress * 2);
  }
  return cubicPoint(curve.center, curve.controlB, curve.outputControl, curve.end, (progress - 0.5) * 2);
}

function IconMark({ kind }: { kind: number }) {
  if (kind === 0) return <><path d="m7 5-5 7 5 7m10-14 5 7-5 7m-2-16-4 20" /></>;
  if (kind === 1) return <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" /></>;
  if (kind === 2) return <><circle cx="5" cy="6" r="2" /><circle cx="19" cy="6" r="2" /><circle cx="12" cy="18" r="2" /><path d="M7 6h5a4 4 0 0 1 4 4v2m0 0-3-3m3 3 3-3M12 14v2" /></>;
  if (kind === 3) return <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>;
  if (kind === 4) return <><rect x="4" y="7" width="16" height="12" rx="4" /><path d="M12 3v4m-4 6h.01M16 13h.01M9 19v2m6-2v2M2 12h2m16 0h2" /></>;
  return <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M8 9v11m6-8h4m-4 4h4" /></>;
}

export function JourneyAnimation() {
  const rootRef = useRef<HTMLDivElement>(null);
  const id = useId().replace(/:/g, "");
  const [layout, setLayout] = useState(getInitialLayout);
  const trackPathRefs = useRef<Array<SVGPathElement | null>>([]);
  const particleElements = useRef<Array<Partial<ParticleElements>>>([]);

  const trackIndices = useMemo(() => getTrackSelection(layout.mode), [layout.mode]);
  const curves = useMemo(() => trackIndices.map((index) => makeCurve(index, layout.height)), [trackIndices, layout.height]);
  const particleSpecs = useMemo(() => buildParticleSpecs(trackIndices, getParticleCount(layout.mode)), [trackIndices, layout.mode]);
  const staticItems = useMemo(() => {
    const picks = [
      { curveIndex: trackIndices[0], progress: 0.27, isIcon: false, icon: 0 },
      { curveIndex: trackIndices[Math.floor(trackIndices.length / 3)], progress: 0.36, isIcon: false, icon: 0 },
      { curveIndex: trackIndices[Math.floor(trackIndices.length * 0.55)], progress: 0.64, isIcon: true, icon: 2 },
      { curveIndex: trackIndices[Math.floor(trackIndices.length * 0.78)], progress: 0.7, isIcon: true, icon: 4 },
      { curveIndex: trackIndices[trackIndices.length - 1], progress: 0.78, isIcon: true, icon: 5 },
    ];
    return picks;
  }, [trackIndices]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const updateSize = () => {
      const box = root.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const width = window.innerWidth;
      const mode: LayoutMode = width <= 760 ? "mobile" : width <= 1024 ? "tablet" : "desktop";
      const height = Number((VIEW_WIDTH * box.height / box.width).toFixed(1));
      const markerScale = Math.max(0.5, Math.min(1.2, 350 / box.width));
      setLayout((previous) => previous.mode === mode && Math.abs(previous.height - height) < 1.5 && Math.abs(previous.markerScale - markerScale) < 0.02 ? previous : { mode, height, markerScale });
    };
    const observer = new ResizeObserver(updateSize);
    observer.observe(root);
    window.addEventListener("resize", updateSize, { passive: true });
    updateSize();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lutByTrack = new Map<number, Point[]>();
    for (const curve of curves) {
      const path = trackPathRefs.current[curve.index];
      if (!path) continue;
      const length = path.getTotalLength();
      const lut: Point[] = [];
      for (let sample = 0; sample <= LUT_SAMPLES; sample++) {
        const point = path.getPointAtLength(length * sample / LUT_SAMPLES);
        lut.push({ x: point.x, y: point.y });
      }
      lutByTrack.set(curve.index, lut);
    }

    const runtime: ParticleRuntime[] = [];
    for (let index = 0; index < particleSpecs.length; index++) {
      const elements = particleElements.current[index] as ParticleElements | undefined;
      const lut = lutByTrack.get(particleSpecs[index].curveIndex);
      if (!elements || !lut) continue;
      runtime.push({ spec: particleSpecs[index], elements, lut, head: { x: 0, y: 0 }, tail: { x: 0, y: 0 } });
    }

    let inView = true;
    let frame = 0;
    let previousTime = 0;
    let elapsed = 0;

    const draw = (time: number) => {
      if (!inView || document.hidden || reducedMotion.matches) {
        frame = 0;
        return;
      }
      if (previousTime) elapsed += Math.min(time - previousTime, 48) / 1000;
      previousTime = time;

      for (let index = 0; index < runtime.length; index++) {
        const item = runtime[index];
        const { spec, elements, lut, head, tail } = item;
        const phase = (spec.phase + elapsed / spec.duration) % 1;
        const morphStartTime = 0.5 - MORPH_SECONDS / (2 * spec.duration);
        const morphEndTime = 0.5 + MORPH_SECONDS / (2 * spec.duration);
        const morph = smoothstep(morphStartTime, morphEndTime, phase);
        let progress: number;
        if (phase < morphStartTime) {
          progress = (phase / morphStartTime) * MORPH_START;
        } else if (phase <= morphEndTime) {
          progress = MORPH_START + (MORPH_END - MORPH_START) * morph;
        } else {
          progress = MORPH_END + ((phase - morphEndTime) / (1 - morphEndTime)) * (1 - MORPH_END);
        }

        const edgeFade = smoothstep(0, 0.045, progress) * (1 - smoothstep(0.91, 1, progress));
        const activation = Math.sin(Math.PI * morph);
        sampleLut(lut, progress, head);
        sampleLut(lut, Math.max(0, progress - CONVERGENCE_CONFIG.particles.trailLength), tail);

        elements.group.setAttribute("transform", `translate(${head.x} ${head.y})`);
        elements.group.setAttribute("opacity", String(edgeFade));
        elements.dot.setAttribute("opacity", String(1 - morph));
        elements.dot.setAttribute("transform", `scale(${layout.markerScale * (1 + activation * CONVERGENCE_CONFIG.morph.dotExpansion * 0.42)})`);
        elements.icon.setAttribute("opacity", String(morph));
        elements.iconInner.setAttribute("transform", `scale(${layout.markerScale * (CONVERGENCE_CONFIG.morph.iconInitialScale + morph * (1 - CONVERGENCE_CONFIG.morph.iconInitialScale))})`);
        elements.halo.setAttribute("opacity", String(activation * CONVERGENCE_CONFIG.morph.haloOpacity));

        const trailOpacity = edgeFade * (1 - morph * 0.85);
        elements.trail.setAttribute("opacity", String(trailOpacity));
        elements.trail.setAttribute("stroke-dashoffset", String(58 - progress * 1000));
        elements.gradient.setAttribute("x1", String(tail.x));
        elements.gradient.setAttribute("y1", String(tail.y));
        elements.gradient.setAttribute("x2", String(head.x));
        elements.gradient.setAttribute("y2", String(head.y));
      }
      frame = window.requestAnimationFrame(draw);
    };

    const start = () => {
      if (!frame && inView && !document.hidden && !reducedMotion.matches) {
        previousTime = 0;
        frame = window.requestAnimationFrame(draw);
      }
    };
    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
      else stop();
    }, { threshold: 0.02 });
    observer.observe(root);
    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    const onMotionChange = () => {
      if (reducedMotion.matches) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onVisibility);
    reducedMotion.addEventListener("change", onMotionChange);
    start();
    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, [curves, particleSpecs, layout.markerScale]);

  const gradientId = (index: number) => `convergence-${id}-trail-${index}`;
  const maskId = `convergence-${id}-edge-mask`;

  return (
    <div className="journey-visual" aria-label="Fluxos convergem e se transformam em produtos digitais">
      <div className="journey-topline">
        <span>Da ideia ao produto</span>
        <span className="journey-index">B / 01-04</span>
      </div>

      <div className="journey-stage-area" ref={rootRef} aria-hidden="true">
        <svg className="convergence-svg" viewBox={`0 0 ${VIEW_WIDTH} ${layout.height}`} preserveAspectRatio="xMidYMid meet">
          <defs>
            <mask id={maskId} maskContentUnits="objectBoundingBox">
              <rect width="1" height="1" fill={`url(#convergence-${id}-edge-fade)`} />
            </mask>
            <linearGradient id={`convergence-${id}-edge-fade`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="black" />
              <stop offset=".055" stopColor="white" />
              <stop offset=".945" stopColor="white" />
              <stop offset="1" stopColor="black" />
            </linearGradient>
            {particleSpecs.map((particle, index) => (
              <linearGradient key={index} ref={(node) => setParticleElement(particleElements.current, index, "gradient", node)} id={gradientId(index)} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="0">
                <stop offset="0" stopColor="var(--convergence-beam-start)" stopOpacity="0" />
                <stop offset=".72" stopColor="var(--convergence-beam-start)" stopOpacity=".22" />
                <stop offset="1" stopColor="var(--convergence-beam-start)" stopOpacity=".68" />
              </linearGradient>
            ))}
          </defs>
          <g className="convergence-flow" mask={`url(#${maskId})`}>
            {curves.map((curve) => (
              <path key={curve.index} ref={(node) => { trackPathRefs.current[curve.index] = node; }} className="convergence-track" data-track={curve.index} data-depth={curve.depth} d={curve.d} />
            ))}
            {particleSpecs.map((particle, index) => {
              const curve = curves.find((item) => item.index === particle.curveIndex);
              return <path key={`${particle.curveIndex}-${index}`} ref={(node) => setParticleElement(particleElements.current, index, "trail", node)} className="convergence-trail" data-track={particle.curveIndex} data-particle={index} d={curve?.d} pathLength="1000" strokeDasharray="58 1000" strokeDashoffset="58" stroke={`url(#${gradientId(index)})`} />;
            })}
            {particleSpecs.map((particle, index) => (
              <g key={`${particle.curveIndex}-${index}`} className="convergence-particle" data-particle={index} data-track={particle.curveIndex} ref={(node) => setParticleElement(particleElements.current, index, "group", node)}>
                <circle className="convergence-halo" r={CONVERGENCE_CONFIG.particles.haloRadius * layout.markerScale} opacity="0" ref={(node) => setParticleElement(particleElements.current, index, "halo", node)} />
                <circle className="convergence-dot" r={CONVERGENCE_CONFIG.particles.dotRadius} ref={(node) => setParticleElement(particleElements.current, index, "dot", node)} />
                <g className="convergence-icon" opacity="0" ref={(node) => setParticleElement(particleElements.current, index, "icon", node)}>
                  <g className="convergence-icon-inner" transform={`scale(${CONVERGENCE_CONFIG.morph.iconInitialScale * layout.markerScale})`} ref={(node) => setParticleElement(particleElements.current, index, "iconInner", node)}>
                    <rect className="convergence-icon-surface" x={-CONVERGENCE_CONFIG.icons.surfaceSize / 2} y={-CONVERGENCE_CONFIG.icons.surfaceSize / 2} width={CONVERGENCE_CONFIG.icons.surfaceSize} height={CONVERGENCE_CONFIG.icons.surfaceSize} rx={CONVERGENCE_CONFIG.icons.surfaceRadius} strokeOpacity={CONVERGENCE_CONFIG.icons.borderOpacity} />
                    <g className="convergence-icon-mark" transform="translate(-18 -18) scale(1.5)"><IconMark kind={particle.icon} /></g>
                  </g>
                </g>
              </g>
            ))}
            <g className="convergence-static">
              {staticItems.map((item, index) => {
                const curve = curves.find((entry) => entry.index === item.curveIndex);
                const point = curve ? approximateCurvePoint(curve, item.progress) : { x: 350, y: layout.height / 2 };
                return <g key={index} transform={`translate(${point.x} ${point.y})`}>
                  <g transform={`scale(${layout.markerScale})`}>
                    {item.isIcon ? <><rect className="convergence-icon-surface" x={-CONVERGENCE_CONFIG.icons.surfaceSize / 2} y={-CONVERGENCE_CONFIG.icons.surfaceSize / 2} width={CONVERGENCE_CONFIG.icons.surfaceSize} height={CONVERGENCE_CONFIG.icons.surfaceSize} rx={CONVERGENCE_CONFIG.icons.surfaceRadius} strokeOpacity={CONVERGENCE_CONFIG.icons.borderOpacity} /><g className="convergence-icon-mark" transform="translate(-18 -18) scale(1.5)"><IconMark kind={item.icon} /></g></> : <circle className="convergence-static-dot" r={CONVERGENCE_CONFIG.particles.dotRadius} />}
                  </g>
                </g>;
              })}
            </g>
          </g>
        </svg>
      </div>

      <div className="journey-footer">
        <span>Produto digital</span>
        <span>Estratégia → produto</span>
      </div>
      <div className="journey-stamp" aria-hidden="true">BASIX<br />DIGITAL</div>
    </div>
  );
}
