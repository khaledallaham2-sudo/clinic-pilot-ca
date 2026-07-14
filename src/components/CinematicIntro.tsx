import { useEffect, useRef, useState } from "react";

const STORY = [
  {
    range: [0, 0.24] as const,
    eyebrow: "AI infrastructure for modern dentistry",
    title: "Clinic Pilot",
    body: "The Future of Dental Practices is Automated.",
    position: "hero",
  },
  {
    range: [0.22, 0.5] as const,
    eyebrow: "Patient operations · 01",
    title: "Intelligent Bots & Workflows",
    body: "Let AI handle bookings, reminders, and patient intake.",
    position: "left",
  },
  {
    range: [0.48, 0.76] as const,
    eyebrow: "Connected practice · 02",
    title: "Seamless API Connections",
    body: "Integrating flawlessly with your existing dental software.",
    position: "right",
  },
  {
    range: [0.74, 1] as const,
    eyebrow: "Your practice, elevated",
    title: "Focus on the smiles.",
    body: "We'll handle the system.",
    position: "final",
  },
] as const;

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

function opacityFor(progress: number, range: readonly [number, number]) {
  const [start, end] = range;
  const fade = Math.min(0.055, (end - start) * 0.24);
  const fadeIn = start === 0 ? 1 : clamp((progress - start) / fade);
  const fadeOut = end === 1 ? 1 : clamp((end - progress) / fade);
  return fadeIn * fadeOut;
}

function drawCover(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement | undefined,
  width: number,
  height: number,
) {
  if (!image?.naturalWidth) return;
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const drawWidth = image.naturalWidth * scale;
  const drawHeight = image.naturalHeight * scale;
  context.clearRect(0, 0, width, height);
  context.drawImage(
    image,
    (width - drawWidth) / 2,
    (height - drawHeight) / 2,
    drawWidth,
    drawHeight,
  );
}

export function CinematicIntro() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sequenceRef = useRef<HTMLElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const targetFrameRef = useRef(0);
  const renderedFrameRef = useRef(-1);
  const animationRef = useRef<number | null>(null);
  const [loadProgress, setLoadProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let cancelled = false;
    document.body.classList.add("cinematic-loading");

    async function preloadFrames() {
      try {
        const response = await fetch("/Frames/manifest.json");
        if (!response.ok) throw new Error("Frame manifest is unavailable");
        const manifest = (await response.json()) as { frames?: string[] };
        const files = manifest.frames ?? [];
        if (!files.length) throw new Error("No cinematic frames were found");

        const images = new Array<HTMLImageElement>(files.length);
        let loaded = 0;
        await Promise.all(
          files.map(
            (file, index) =>
              new Promise<void>((resolve, reject) => {
                const image = new Image();
                image.decoding = "async";
                image.onload = () => {
                  images[index] = image;
                  loaded += 1;
                  if (!cancelled) {
                    setLoadProgress(Math.round((loaded / files.length) * 100));
                  }
                  resolve();
                };
                image.onerror = () => reject(new Error(`Unable to load ${file}`));
                image.src = `/Frames/${file}`;
              }),
          ),
        );

        if (!cancelled) {
          framesRef.current = images;
          setReady(true);
          document.body.classList.remove("cinematic-loading");
          document.body.classList.add("cinematic-ready");
        }
      } catch (error) {
        if (!cancelled) {
          setLoadError(
            error instanceof Error ? error.message : "Unable to load cinematic sequence",
          );
          document.body.classList.remove("cinematic-loading");
        }
      }
    }

    void preloadFrames();
    return () => {
      cancelled = true;
      document.body.classList.remove("cinematic-loading", "cinematic-ready");
    };
  }, []);

  useEffect(() => {
    if (!ready || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d", { alpha: false, desynchronized: true });
    if (!context) return;
    let displayFrame = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderedFrameRef.current = -1;
    };

    const render = () => {
      displayFrame += (targetFrameRef.current - displayFrame) * 0.16;
      if (Math.abs(targetFrameRef.current - displayFrame) < 0.02) {
        displayFrame = targetFrameRef.current;
      }
      const frameIndex = Math.round(displayFrame);
      if (frameIndex !== renderedFrameRef.current) {
        drawCover(context, framesRef.current[frameIndex], window.innerWidth, window.innerHeight);
        renderedFrameRef.current = frameIndex;
      }
      animationRef.current = requestAnimationFrame(render);
    };

    const onScroll = () => {
      const section = sequenceRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const distance = section.offsetHeight - window.innerHeight;
      const progress = clamp(-rect.top / Math.max(distance, 1));
      targetFrameRef.current = progress * (framesRef.current.length - 1);
      setScrollProgress(progress);
    };

    resize();
    onScroll();
    render();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (animationRef.current !== null) cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, [ready]);

  return (
    <>
      <div
        className={`cinematic-preloader ${ready ? "cinematic-preloader--complete" : ""}`}
        aria-live="polite"
        aria-hidden={ready}
      >
        <div className="cinematic-preloader__mark" aria-hidden="true">
          <span className="cinematic-preloader__orb" />
          <span className="cinematic-preloader__ring" />
        </div>
        <p className="cinematic-preloader__label">Preparing your intelligent practice</p>
        <div className="cinematic-preloader__track">
          <span style={{ width: `${loadProgress}%` }} />
        </div>
        <span className="cinematic-preloader__count">
          {loadError || `${String(loadProgress).padStart(2, "0")}%`}
        </span>
      </div>

      <section
        id="top"
        className="cinematic-intro"
        ref={sequenceRef}
        aria-label="Clinic Pilot automation story"
      >
        <div className="cinematic-intro__sticky">
          <canvas
            ref={canvasRef}
            className="cinematic-intro__canvas"
            aria-label="A digital tooth transforming into a connected automation network"
          />
          <div className="cinematic-intro__wash" />

          <header className="cinematic-header">
            <a className="cinematic-brand" href="#top" aria-label="ClinicPilot home">
              <span className="cinematic-brand__signal" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>
                CLINIC <b>PILOT</b>
              </span>
            </a>
            <a className="cinematic-header__cta" href="#contact">
              Book a demo <span aria-hidden="true">↘</span>
            </a>
          </header>

          <div className="cinematic-story">
            {STORY.map((item) => {
              const opacity = ready ? opacityFor(scrollProgress, item.range) : 0;
              const shift = (1 - opacity) * 28;
              const Heading = item.position === "hero" ? "h1" : "h2";
              return (
                <article
                  className={`cinematic-card cinematic-card--${item.position}`}
                  key={item.title}
                  style={{
                    opacity,
                    transform: `translate3d(0, ${shift}px, 0)`,
                    pointerEvents: opacity > 0.5 ? "auto" : "none",
                  }}
                >
                  <p className="cinematic-card__eyebrow">
                    <span />
                    {item.eyebrow}
                  </p>
                  <Heading className="cinematic-card__title">{item.title}</Heading>
                  <p className="cinematic-card__body">{item.body}</p>
                  {item.position === "hero" && (
                    <div className="cinematic-card__meta">
                      <span>Scroll to explore</span>
                      <i />
                    </div>
                  )}
                  {item.position === "final" && (
                    <a className="cinematic-card__button" href="#sales">
                      Explore ClinicPilot <span aria-hidden="true">↓</span>
                    </a>
                  )}
                </article>
              );
            })}
          </div>

          <aside className="cinematic-progress" aria-hidden="true">
            <span className="cinematic-progress__label">Transformation</span>
            <div className="cinematic-progress__line">
              <i style={{ height: `${scrollProgress * 100}%` }} />
            </div>
            <span className="cinematic-progress__value">
              {String(Math.round(scrollProgress * 100)).padStart(2, "0")}
            </span>
          </aside>

          <div className="cinematic-status" aria-hidden="true">
            <i /> AI systems online
          </div>
        </div>
      </section>
    </>
  );
}
