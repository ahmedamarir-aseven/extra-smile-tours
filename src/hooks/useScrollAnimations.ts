import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocation } from "@tanstack/react-router";

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimations() {
  const location = useLocation();

  useEffect(() => {
    // Respect reduced motion preferences
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    // Delay slightly to ensure TanStack Router DOM is fully mounted and rendered
    const timeout = setTimeout(() => {
      const ctx = gsap.context(() => {
        // 1. STAGGERED GRIDS (Bento cards, tour cards, destination chips)
        const staggerContainers = document.querySelectorAll<HTMLElement>("[data-scroll-stagger]");
        staggerContainers.forEach((container) => {
          const items = Array.from(container.children);
          if (items.length === 0) return;

          gsap.fromTo(
            items,
            { y: 45, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.14,
              ease: "power3.out",
              scrollTrigger: {
                trigger: container,
                start: "top 86%",
                toggleActions: "play none none none",
              },
            }
          );
        });

        // 2. SECTION HEADERS & FADE-UP ELEMENTS
        const fadeElements = document.querySelectorAll<HTMLElement>("[data-scroll-fade]");
        fadeElements.forEach((el) => {
          gsap.fromTo(
            el,
            { y: 35, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                toggleActions: "play none none none",
              },
            }
          );
        });

        // 3. SCALE-UP BENTO CARDS & HERO/CTA CARDS
        const scaleElements = document.querySelectorAll<HTMLElement>("[data-scroll-scale]");
        scaleElements.forEach((el) => {
          gsap.fromTo(
            el,
            { scale: 0.94, opacity: 0, y: 24 },
            {
              scale: 1,
              opacity: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 86%",
                toggleActions: "play none none none",
              },
            }
          );
        });

        // 4. STATS ANIMATED COUNTERS
        const counterElements = document.querySelectorAll<HTMLElement>("[data-stat-target]");
        counterElements.forEach((stat) => {
          const target = parseFloat(stat.getAttribute("data-stat-target") || "0");
          const prefix = stat.getAttribute("data-stat-prefix") || "";
          const suffix = stat.getAttribute("data-stat-suffix") || "";
          const isFloat = target % 1 !== 0;

          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: stat,
              start: "top 90%",
              toggleActions: "play none none none",
            },
            onUpdate: () => {
              if (isFloat) {
                stat.textContent = `${prefix}${obj.val.toFixed(1)}${suffix}`;
              } else {
                stat.textContent = `${prefix}${Math.floor(obj.val).toLocaleString()}${suffix}`;
              }
            },
          });
        });

        // 5. PARALLAX SCRUB IMAGES
        const parallaxImages = document.querySelectorAll<HTMLElement>("[data-scroll-parallax]");
        parallaxImages.forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: img.parentElement || img,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5,
              },
            }
          );
        });

        ScrollTrigger.refresh();
      });

      return () => {
        ctx.revert();
      };
    }, 150);

    return () => {
      clearTimeout(timeout);
    };
  }, [location.pathname]);
}
