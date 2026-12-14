import { useCallback, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { Button } from "@/components/ui/button";
import WayglimBackground from "@/components/WayglimBackground";
import { useIsSmallScreen } from "@/hooks/useIsSmallScreen";

const heroLines = [
  { words: ["Your", "Business"], emphasis: false, startIndex: 0 },
  { words: ["Has", "the", "Idea."], emphasis: false, startIndex: 2 },
  { words: ["We", "Build", "the", "Rest."], emphasis: true, startIndex: 5 },
];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const introDoneRef = useRef(false);
  const hoveredIndexRef = useRef<number | null>(null);
  const leaveTimerRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);
  const isSmallScreen = useIsSmallScreen();

  const applyCinematicFocus = useCallback(
    (activeIdx: number | null) => {
      const root = heroRef.current;
      if (!root || reducedMotionRef.current || !introDoneRef.current || isSmallScreen) return;

      const words = root.querySelectorAll<HTMLElement>(".hero-blur-word");
      const ctas = root.querySelector<HTMLElement>(".hero-cta-group");

      if (activeIdx === null) {
        gsap.to(words, {
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.6,
          ease: "power2.out",
          overwrite: "auto",
          clearProps: "filter",
        });
        if (ctas) {
          gsap.to(ctas, {
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.55,
            ease: "power2.out",
            overwrite: "auto",
            clearProps: "filter",
          });
        }
        return;
      }

      words.forEach((word, idx) => {
        const distance = Math.abs(idx - activeIdx);
        if (distance === 0) {
          gsap.to(word, {
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.45,
            ease: "power3.out",
            overwrite: "auto",
          });
        } else if (distance === 1) {
          gsap.to(word, {
            opacity: 0.72,
            filter: "blur(1.8px)",
            duration: 0.55,
            ease: "power3.out",
            overwrite: "auto",
          });
        } else {
          gsap.to(word, {
            opacity: 0.48,
            filter: "blur(3.8px)",
            duration: 0.6,
            ease: "power3.out",
            overwrite: "auto",
          });
        }
      });

      if (ctas) {
        gsap.to(ctas, {
          opacity: 0.72,
          filter: "blur(2px)",
          duration: 0.55,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    },
    [isSmallScreen],
  );

  const handleWordEnter = useCallback(
    (index: number) => {
      if (isSmallScreen) return;
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
        leaveTimerRef.current = null;
      }
      hoveredIndexRef.current = index;
      applyCinematicFocus(index);
    },
    [applyCinematicFocus, isSmallScreen],
  );

  const handleWordLeave = useCallback(() => {
    if (isSmallScreen) return;
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
    }
    leaveTimerRef.current = window.setTimeout(() => {
      hoveredIndexRef.current = null;
      applyCinematicFocus(null);
      leaveTimerRef.current = null;
    }, 55);
  }, [applyCinematicFocus, isSmallScreen]);

  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    reducedMotionRef.current = prefersReducedMotion;
    introDoneRef.current = false;

    const ctx = gsap.context(() => {
      const words = root.querySelectorAll<HTMLElement>(".hero-blur-word");
      const ctas = root.querySelector<HTMLElement>(".hero-cta-group");

      if (prefersReducedMotion) {
        gsap.set(words, { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" });
        if (ctas) gsap.set(ctas, { opacity: 1, y: 0, filter: "blur(0px)" });
        introDoneRef.current = true;
        return;
      }

      // Lightweight GPU-only fade on small screens (no filter blur or scale)
      if (isSmallScreen) {
        const mobileTl = gsap.timeline({
          defaults: { ease: "power2.out" },
          onComplete: () => {
            introDoneRef.current = true;
          },
        });
        mobileTl.fromTo(
          words,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.03 },
        );
        if (ctas) {
          mobileTl.fromTo(
            ctas,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.4 },
            "-=0.2",
          );
        }
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          introDoneRef.current = true;
          if (hoveredIndexRef.current !== null) {
            applyCinematicFocus(hoveredIndexRef.current);
          }
        },
      });

      tl.fromTo(
        words,
        {
          opacity: 0,
          y: 28,
          scale: 0.96,
          filter: "blur(16px)",
          willChange: "transform, opacity, filter",
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.95,
          stagger: 0.085,
          clearProps: "filter,willChange",
        },
      );

      if (ctas) {
        tl.fromTo(
          ctas,
          {
            opacity: 0,
            y: 18,
            filter: "blur(10px)",
            willChange: "transform, opacity, filter",
          },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.75,
            clearProps: "filter,willChange",
          },
          "-=0.45",
        );
      }
    }, heroRef);

    return () => {
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
        leaveTimerRef.current = null;
      }
      ctx.revert();
    };
  }, [applyCinematicFocus, isSmallScreen]);

  return (
    <section
      ref={heroRef}
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-end overflow-hidden text-primary-foreground bg-[#05050a]"
    >
      <WayglimBackground paused={isSmallScreen} />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#05050a]/65 via-[#05050a]/15 to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-screen-2xl px-5 pt-32 pb-12 sm:px-8 sm:pb-16 lg:px-12 flex flex-col">
        <div className="flex flex-col items-center text-center w-full mb-16 md:mb-24">
          <h1
            id="hero-title"
            aria-label="Your Business Has the Idea. We Build the Rest."
            onMouseLeave={handleWordLeave}
            className="max-w-6xl text-[clamp(2.8rem,7vw,7.5rem)] font-medium leading-[1.05] cursor-default"
          >
            {heroLines.map((line, lineIdx) => (
              <div
                key={lineIdx}
                className={
                  line.emphasis
                    ? undefined
                    : "font-display font-medium tracking-[-0.035em] text-white"
                }
              >
                {line.emphasis ? (
                  <em className="font-serif font-normal text-primary">
                    {line.words.map((word, wordIdx) => {
                      const globalIndex = line.startIndex + wordIdx;
                      return (
                        <span key={wordIdx}>
                          <span
                            onMouseEnter={() => handleWordEnter(globalIndex)}
                            onMouseLeave={handleWordLeave}
                            className="hero-blur-word inline-block"
                          >
                            {word}
                          </span>
                          {wordIdx < line.words.length - 1 ? " " : null}
                        </span>
                      );
                    })}
                  </em>
                ) : (
                  line.words.map((word, wordIdx) => {
                    const globalIndex = line.startIndex + wordIdx;
                    return (
                      <span key={wordIdx}>
                        <span
                          onMouseEnter={() => handleWordEnter(globalIndex)}
                          onMouseLeave={handleWordLeave}
                          className="hero-blur-word inline-block"
                        >
                          {word}
                        </span>
                        {wordIdx < line.words.length - 1 ? " " : null}
                      </span>
                    );
                  })
                )}
              </div>
            ))}
          </h1>
        </div>

        <div className="hero-cta-group flex flex-col md:flex-row items-center justify-center gap-4 w-full">
          <Button
            asChild
            size="lg"
            className="rounded-none uppercase tracking-[.14em] bg-white text-[#111329] hover:bg-white/90"
          >
            <Link to="/services">
              Explore Us <ArrowDown className="ml-2 size-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-none uppercase tracking-[.14em] bg-transparent text-white border-white hover:bg-white hover:text-[#111329]"
          >
            <Link to="/contact">
              Contact us <ArrowUpRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
