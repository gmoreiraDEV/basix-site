"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { ArrowUpRight, Code2, Layers3, Rocket } from "lucide-react";

function ExplosionIcon({ size = 64, strokeWidth = 1.7 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round">
      <path d="M32 4 38 21 55 12 45 27 62 32 45 37 55 52 38 43 32 60 26 43 9 52 19 37 2 32 19 27 9 12 26 21 32 4Z" />
      <circle cx="32" cy="32" r="5" />
    </svg>
  );
}

const stages = [
  { title: "Entender a oportunidade", Icon: ExplosionIcon },
  { title: "Desenhar o produto", Icon: Layers3 },
  { title: "Construir junto", Icon: Code2 },
  { title: "Lançar e evoluir", Icon: ArrowUpRight },
];

type JourneyPhase = "intro" | "icon" | "label" | "settle" | "progress" | "reset";
type JourneyScene = { step: number; phase: JourneyPhase };

export function JourneyAnimation() {
  const [scene, setScene] = useState<JourneyScene>({ step: 0, phase: "intro" });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setScene({ step: 4, phase: "progress" });
      return;
    }

    let disposed = false;
    const timers = new Set<number>();
    const schedule = (callback: () => void, delay: number) => {
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        if (!disposed) callback();
      }, delay);
      timers.add(timer);
    };

    const playStep = (step: number) => {
      if (disposed) return;
      setScene({ step, phase: "icon" });
      schedule(() => setScene({ step, phase: "label" }), 1250);
      schedule(() => setScene({ step, phase: "settle" }), 2450);

      if (step === 1) {
        schedule(() => setScene({ step, phase: "reset" }), 4100);
        schedule(() => playStep(2), 4650);
      } else {
        schedule(() => setScene({ step, phase: "progress" }), 3900);
        const nextStep = step === 4 ? 1 : step + 1;
        const resetAt = step === 4 ? 5900 : 5350;
        schedule(() => setScene({ step, phase: "reset" }), resetAt);
        if (step === 4) {
          schedule(() => setScene({ step: 0, phase: "intro" }), 6500);
          schedule(() => playStep(nextStep), 7300);
        } else {
          schedule(() => playStep(nextStep), 5900);
        }
      }
    };

    schedule(() => playStep(1), 700);
    return () => {
      disposed = true;
      timers.forEach(window.clearTimeout);
    };
  }, []);

  const { step, phase } = scene;
  const isShowingBlocks = phase === "settle" || phase === "progress";
  const showProgress = phase === "progress" && step > 1;
  const progressWidth = step === 4 ? "100%" : `${((step - 1) / 3) * 100}%`;
  const visibleMiniCount = phase === "progress" ? step : step - 1;
  const displayStep = step || 1;

  return (
    <div className="journey-visual" aria-label="Jornada de construção de um produto digital">
      <div className="journey-topline">
        <span>Da ideia ao produto</span>
        <span className="journey-index">B / {String(displayStep).padStart(2, "0")}-04</span>
      </div>

      <div className="journey-stage-area" aria-hidden="true">
        {isShowingBlocks && step > 1 && stages.slice(0, visibleMiniCount).map(({ title, Icon }, index) => (
          <div className="journey-mini" data-stage={index + 1} key={index}>
            <span className="journey-mini-icon"><Icon size={18} strokeWidth={1.7} /></span>
            <span className="journey-mini-number">{String(index + 1).padStart(2, "0")}</span>
            <span className="journey-mini-title">{title}</span>
          </div>
        ))}

        {step > 0 && (phase === "icon" || phase === "label" || phase === "settle") && (
          <div className="journey-active" data-stage={step} data-phase={phase} key={step}>
            <span className="journey-icon-frame">
              {step === 1 && <span className="journey-explosion-icon"><ExplosionIcon size={68} strokeWidth={1.5} /></span>}
              {step === 2 && <Layers3 className="journey-stack-icon" size={64} strokeWidth={1.4} />}
              {step === 3 && <Code2 className="journey-code-icon" size={64} strokeWidth={1.4} />}
              {step === 3 && <span className="journey-code-cut" />}
              {step === 4 && <Rocket className="journey-rocket-icon" size={64} strokeWidth={1.4} />}
              {step === 4 && <ArrowUpRight className="journey-launch-arrow" size={52} strokeWidth={1.5} />}
            </span>
            <span className="journey-active-number">{String(step).padStart(2, "0")}</span>
            <span className="journey-active-title">{stages[step - 1].title}</span>
          </div>
        )}

        {showProgress && (
          <div className="journey-progress" style={{ "--progress-scale": String(Number.parseFloat(progressWidth) / 100) } as CSSProperties}>
            <span />
          </div>
        )}
      </div>

      <div className="journey-footer">
        <span>Produto digital</span>
        <span>Estratégia → produto</span>
      </div>
      <div className="journey-stamp" aria-hidden="true">BASIX<br />DIGITAL</div>
    </div>
  );
}
