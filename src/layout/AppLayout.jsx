import { Suspense, useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router";
import Lenis from "lenis";

import { Header } from "./Header";
import Footer from "./Footer";
import {
  prefetch,
  getAllEvent,
  getAboutHero,
  getBlogHero,
  getBlogPost,
  getVolunteerHero,
  getSponsorHero,
  getContactHero,
} from "../services/api";

export default function AppLayout() {
  const { pathname } = useLocation();
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      lerp: 0.08,
    });

    lenisRef.current = lenis;

    let animationFrameId;

    function raf(time) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }

    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, []);

  // Home load hoye gele browser idle thakle baki page-er code + data background-e anche
  useEffect(() => {
    const warm = () => {
      import("../pages/EventsPage");
      import("../pages/AboutPage");
      import("../pages/Blog");
      import("../pages/BlogPostPage");
      import("../pages/EventDetailPage");
      import("../pages/Volunteer");
      import("../pages/Sponsor");
      import("../pages/Contact");
      prefetch([
        getAllEvent,
        getAboutHero,
        getBlogHero,
        getBlogPost,
        getVolunteerHero,
        getSponsorHero,
        getContactHero,
      ]);
    };
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1500));
    const cancel = window.cancelIdleCallback || clearTimeout;
    const id = idle(warm, { timeout: 4000 });
    return () => cancel(id);
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: false });
    }
  }, [pathname]);

  return (
    <div>
      <Header />
      <main>
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}