import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Nav } from "@/components/etailed/Nav";
import { Footer } from "@/components/etailed/Footer";
import heroImage from "@/assets/etailed-hero.jpg";
import {
  Target,
  Rocket,
  Heart,
  CheckCircle2,
  Sparkles,
  GraduationCap,
  ShoppingCart,
  Megaphone,
  Zap,
  Handshake,
  Headset,
} from "lucide-react";
import { motion } from "framer-motion";
import { useIsSmallScreen } from "@/hooks/useIsSmallScreen";

export default function AboutPage() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isHovered = useRef(false);
  const isSmallScreen = useIsSmallScreen();

  useEffect(() => {
    document.title = "About Us — E-TAILED DIGITAL INDIA";
  }, []);

  useEffect(() => {
    if (isSmallScreen) return;
    let animationFrameId: number;
    let lastTime: number | null = null;
    const speedPxPerSec = 40;

    const scroll = (time: number) => {
      if (lastTime !== null && !isHovered.current && scrollRef.current) {
        const dt = Math.min((time - lastTime) / 1000, 0.05);
        const el = scrollRef.current;
        el.scrollLeft += speedPxPerSec * dt;
        const singleSetWidth = el.scrollWidth / 6;
        if (singleSetWidth > 0 && el.scrollLeft >= singleSetWidth * 4) {
          el.scrollLeft -= singleSetWidth;
        }
      }
      lastTime = time;
      animationFrameId = requestAnimationFrame(scroll);
    };
    animationFrameId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isSmallScreen]);

  const specialties = [
    "Digital Marketing (SEO, Social Media, Paid Ads)",
    "Custom SaaS Development (CRM, ERP, LMS, HRMS)",
    "Website & E-Commerce Solutions",
    "Marketing Automation & CRM Setup",
    "Branding, Content & Creative Services",
    "White-Label Delivery for Agencies",
  ];

  const coreValues = [
    {
      title: "Our Mission",
      desc: "To deliver high-impact digital marketing and SaaS solutions that help businesses generate leads, increase revenue, and scale efficiently.",
      icon: Target,
      isList: false,
    },
    {
      title: "Our Vision",
      desc: "To become India's most trusted digital marketing and SaaS partner, empowering thousands of businesses with technology-driven growth.",
      icon: Rocket,
      isList: false,
    },
    {
      title: "Our Values",
      desc: ["Transparency", "Quality", "Innovation", "Affordability", "Real-world outcomes"],
      icon: Heart,
      isList: true,
    },
  ];

  // Duplicate on desktop for continuous scroll; single list on small screens
  const visibleValues = isSmallScreen
    ? coreValues
    : [...coreValues, ...coreValues, ...coreValues, ...coreValues, ...coreValues, ...coreValues];

  return (
    <>
      <Nav />
      <main className="bg-background min-h-screen">
        {/* Hero Section */}
        <div className="bg-[#111329]">
          <section className="relative w-full min-h-screen pt-32 pb-20 px-4 sm:px-8 lg:px-12 flex flex-col justify-center items-center overflow-hidden bg-background rounded-b-[2rem] md:rounded-b-[3rem] border-b border-border/30">
            {/* Faded Background */}
            <div className="absolute inset-0 z-0 opacity-40 mix-blend-overlay pointer-events-none overflow-hidden rounded-b-[2rem] md:rounded-b-[3rem]">
              <img
                src={heroImage}
                alt="About Us Background"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-background/80" />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
            </div>

            <div className="relative z-10 mx-auto w-full flex flex-col items-center text-center">
              <motion.h1
                initial={
                  isSmallScreen ? { opacity: 0, y: 12 } : { opacity: 0, y: 18, filter: "blur(8px)" }
                }
                animate={
                  isSmallScreen ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: "blur(0px)" }
                }
                transition={{ duration: isSmallScreen ? 0.45 : 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
              >
                About <em className="font-serif font-normal italic text-primary">Us</em>
              </motion.h1>

              <motion.p
                initial={
                  isSmallScreen ? { opacity: 0, y: 10 } : { opacity: 0, y: 16, filter: "blur(6px)" }
                }
                animate={
                  isSmallScreen ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: "blur(0px)" }
                }
                transition={{
                  duration: isSmallScreen ? 0.45 : 0.75,
                  delay: isSmallScreen ? 0.06 : 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-base md:text-lg text-muted-foreground leading-relaxed mb-16 font-medium max-w-2xl"
              >
                <strong className="text-foreground">E-Tailed Digital India</strong> is a leading
                digital marketing and SaaS company helping businesses grow online with data-driven
                campaigns, custom software products, and automation solutions.
              </motion.p>

              <div className="mb-20 w-full max-w-screen-xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 w-full text-left">
                  {specialties.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={
                        isSmallScreen
                          ? { opacity: 0, y: 10 }
                          : { opacity: 0, y: 14, filter: "blur(6px)" }
                      }
                      whileInView={
                        isSmallScreen
                          ? { opacity: 1, y: 0 }
                          : { opacity: 1, y: 0, filter: "blur(0px)" }
                      }
                      viewport={{ once: true }}
                      transition={{
                        delay: isSmallScreen ? 0.05 + index * 0.03 : 0.18 + index * 0.07,
                        duration: isSmallScreen ? 0.4 : 0.65,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-foreground font-medium text-sm md:text-base tracking-wide">
                        {item}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div
                initial={
                  isSmallScreen ? { opacity: 0, y: 12 } : { opacity: 0, y: 24, filter: "blur(8px)" }
                }
                whileInView={
                  isSmallScreen ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: "blur(0px)" }
                }
                viewport={{ once: true }}
                transition={{
                  delay: isSmallScreen ? 0.05 : 0.15,
                  duration: isSmallScreen ? 0.45 : 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-[#1B1D38] text-white border border-white/5 py-8 px-6 md:px-12 rounded-2xl w-[95%] max-w-screen-xl relative overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 text-center md:text-left"
              >
                {/* Abstract decorative elements (hidden on small screens for GPU savings) */}
                <Sparkles className="hidden md:block absolute top-4 right-8 w-24 h-24 text-white/5 -rotate-12 pointer-events-none" />
                <div className="hidden md:block absolute -bottom-20 -left-20 w-64 h-64 bg-primary/10 rounded-full blur-[3rem] pointer-events-none" />
                <div className="hidden md:block absolute -top-20 -right-20 w-64 h-64 bg-[#080699]/20 rounded-full blur-[3rem] pointer-events-none" />
                <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[200%] border-[1px] border-white/5 rounded-[40%] pointer-events-none" />
                <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[240%] border-[1px] border-white/[0.02] rounded-[40%] pointer-events-none rotate-6" />

                <div className="flex flex-col items-center md:items-start shrink-0 relative z-10">
                  <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-primary mb-1">
                    Our Goal
                  </span>
                  <span className="text-xs md:text-sm font-medium text-white/50 tracking-widest uppercase">
                    Is Simple
                  </span>
                </div>

                <div className="hidden md:block w-px h-16 bg-white/10 shrink-0 relative z-10" />

                <p className="text-base md:text-lg lg:text-xl font-medium leading-relaxed relative z-10 max-w-3xl text-white/90">
                  To help businesses accelerate growth through powerful digital marketing strategies
                  and scalable SaaS technology.
                </p>
              </motion.div>
            </div>
          </section>
        </div>

        {/* Auto-Scrolling Section */}
        <section className="py-16 border-y border-white/5 bg-[#111329] text-white overflow-hidden relative">
          {/* Gradient Fades for edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-[#111329] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-[#111329] to-transparent z-10 pointer-events-none" />

          <div
            ref={scrollRef}
            className={`flex gap-6 md:gap-8 px-4 py-4 ${
              isSmallScreen ? "overflow-x-auto snap-x snap-mandatory" : "overflow-x-hidden"
            }`}
            onMouseEnter={() => (isHovered.current = true)}
            onMouseLeave={() => (isHovered.current = false)}
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {visibleValues.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="w-[85vw] max-w-[400px] shrink-0 snap-start bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 hover:border-primary/50 transition-colors shadow-sm flex flex-col group cursor-default md:backdrop-blur-sm"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-center justify-center text-primary shrink-0">
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                  </div>

                  {item.isList ? (
                    <ul className="flex flex-col gap-3">
                      {(item.desc as string[]).map((val, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-3 text-white/70 font-medium text-lg"
                        >
                          <div className="w-2 h-2 rounded-full bg-primary/60 group-hover:bg-primary transition-colors" />
                          {val}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-white/70 leading-relaxed text-lg font-medium">{item.desc}</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Ready to Grow CTA Section */}
        <section className="py-16 px-5 sm:px-8 lg:px-12 bg-background text-foreground border-t border-border/40">
          <div className="mx-auto max-w-screen-xl flex flex-col items-center text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 max-w-3xl leading-tight">
              Ready to Grow Your <br className="hidden md:block" />
              <em className="font-serif font-normal italic text-primary">Business?</em>
            </h2>
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-2xl mb-10">
              Partner with us for digital marketing campaigns, custom SaaS products, and automation
              that delivers measurable results
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center bg-primary text-primary-foreground hover:bg-primary/90 px-10 py-4 rounded-full text-sm font-bold uppercase tracking-wider transition-colors shadow-lg"
            >
              Contact Us
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
