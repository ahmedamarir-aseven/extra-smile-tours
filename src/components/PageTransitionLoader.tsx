import { useEffect, useState, useRef } from "react";
import { useLocation, useRouter, useRouterState } from "@tanstack/react-router";

function scrollPageToTop(hash?: string) {
  if (typeof window === "undefined") return;
  if (hash) {
    const id = hash.replace(/^#/, "");
    const target = id ? document.getElementById(id) : null;
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
  }
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export function PageTransitionLoader() {
  const location = useLocation();
  const router = useRouter();
  const isLoading = useRouterState({ select: (s) => s.isLoading });
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const currentUrlRef = useRef(`${location.pathname}${location.searchStr || ""}`);
  const hideTimerRef = useRef<NodeJS.Timeout | null>(null);
  const safetyTimerRef = useRef<NodeJS.Timeout | null>(null);

  const triggerLoader = () => {
    setActive(true);
    requestAnimationFrame(() => {
      setVisible(true);
    });

    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);

    hideTimerRef.current = setTimeout(() => {
      setVisible(false);
      hideTimerRef.current = setTimeout(() => {
        setActive(false);
      }, 200);
    }, 280);

    safetyTimerRef.current = setTimeout(() => {
      setVisible(false);
      setTimeout(() => setActive(false), 200);
    }, 2000);
  };

  useEffect(() => {
    const nextUrl = `${location.pathname}${location.searchStr || ""}`;
    if (nextUrl !== currentUrlRef.current) {
      const pathChanged = currentUrlRef.current.split("?")[0] !== location.pathname;
      currentUrlRef.current = nextUrl;
      scrollPageToTop(location.hash);
      requestAnimationFrame(() => scrollPageToTop(location.hash));
      if (pathChanged) {
        triggerLoader();
      }
    }
  }, [location.pathname, location.searchStr, location.hash]);

  useEffect(() => {
    const unsub = router.subscribe("onResolved", ({ pathChanged, hrefChanged }) => {
      if (!hrefChanged && !pathChanged) return;
      const hash = window.location.hash;
      scrollPageToTop(hash);
      requestAnimationFrame(() => scrollPageToTop(hash));
    });
    return () => {
      unsub();
    };
  }, [router]);

  useEffect(() => {
    if (isLoading) {
      setActive(true);
      setVisible(true);
    } else if (!isLoading && active) {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      hideTimerRef.current = setTimeout(() => {
        setVisible(false);
        setTimeout(() => setActive(false), 200);
      }, 200);
    }
  }, [isLoading]);

  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (!href) return;

      if (
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("wa.me") ||
        href.startsWith("#") ||
        target.target === "_blank" ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey
      ) {
        return;
      }

      try {
        const url = new URL(href, window.location.origin);
        if (url.origin === window.location.origin && url.pathname !== window.location.pathname) {
          triggerLoader();
        }
      } catch {
        // Safe ignore
      }
    };

    document.addEventListener("click", handleLinkClick, true);
    return () => {
      document.removeEventListener("click", handleLinkClick, true);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
    };
  }, []);

  if (!active) return null;

  return (
    <div
      className={`fixed inset-0 z-[99999] flex items-center justify-center bg-background/80 backdrop-blur-xs transition-opacity duration-200 ease-out select-none ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      aria-hidden={!visible}
    >
      {/* Simple circle loader */}
      <div
        className="w-10 h-10 rounded-full border-3 border-stone-200 border-t-primary animate-spin"
        role="status"
        aria-label="Loading"
      />
    </div>
  );
}
