"use client";

import { useEffect, useState, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Image from "next/image";
import "./LoadingSpinner.css";

export default function LoadingSpinner() {
  const [isLoading, setIsLoading] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isInitialLoadRef = useRef(true);

  useEffect(() => {
    // Only run comprehensive preloader check on initial mount
    if (!isInitialLoadRef.current) return;

    let isDisposed = false;

    const hideSpinner = () => {
      if (isDisposed) return;
      setIsFadingOut(true);
      setTimeout(() => {
        if (!isDisposed) {
          setIsLoading(false);
          isInitialLoadRef.current = false;
        }
      }, 500);
    };

    const verifyAssetsAndFinish = () => {
      if (isDisposed) return;

      // 1. Check window document readystate
      const windowLoaded = document.readyState === "complete";

      // 2. Check all DOM images
      const images = Array.from(document.images);
      const imagesLoaded = images.every((img) => img.complete && img.naturalWidth !== 0);

      // 3. Check hero background video readiness if video element exists on page
      const heroVideo = document.querySelector("section video") as HTMLVideoElement | null;
      const heroVideoReady =
        !heroVideo ||
        (window as any).__heroVideoReady === true ||
        heroVideo.readyState >= 3;

      if (windowLoaded && imagesLoaded && heroVideoReady) {
        hideSpinner();
      } else {
        // Retry verification after a brief delay or attach missing listeners
        if (!windowLoaded) {
          window.addEventListener("load", verifyAssetsAndFinish, { once: true });
        }
        if (heroVideo && !heroVideoReady) {
          window.addEventListener("hero-video-ready", verifyAssetsAndFinish, { once: true });
          heroVideo.addEventListener("canplaythrough", verifyAssetsAndFinish, { once: true });
          heroVideo.addEventListener("loadeddata", verifyAssetsAndFinish, { once: true });
        }
        // Fallback safety cap: ensure spinner doesn't get stuck indefinitely if network drops
        const timeoutId = setTimeout(verifyAssetsAndFinish, 1500);
        return () => clearTimeout(timeoutId);
      }
    };

    // Initial check
    if (document.readyState === "complete") {
      verifyAssetsAndFinish();
    } else {
      window.addEventListener("load", verifyAssetsAndFinish, { once: true });
    }

    window.addEventListener("hero-video-ready", verifyAssetsAndFinish, { once: true });

    // Global safety timer (e.g. 10s max) so page eventually opens even on ultra-slow connection
    const maxSafetyTimer = setTimeout(() => {
      hideSpinner();
    }, 10000);

    return () => {
      isDisposed = true;
      window.removeEventListener("load", verifyAssetsAndFinish);
      window.removeEventListener("hero-video-ready", verifyAssetsAndFinish);
      clearTimeout(maxSafetyTimer);
    };
  }, []);

  // Soft spinner on subsequent client route navigation
  useEffect(() => {
    if (isInitialLoadRef.current) return;

    setIsLoading(true);
    setIsFadingOut(false);

    const timer = setTimeout(() => {
      setIsFadingOut(true);
      const unmountTimer = setTimeout(() => {
        setIsLoading(false);
      }, 500);
      return () => clearTimeout(unmountTimer);
    }, 300);

    return () => clearTimeout(timer);
  }, [pathname, searchParams]);

  if (!isLoading) return null;

  return (
    <div className={`loading-spinner-overlay ${isFadingOut ? "fade-out" : ""}`}>
      <div className="loading-spinner-container">
        <div className="spinner-circle">
          <Image
            src="/images/toetripper-logo.png"
            alt="Loading..."
            width={80}
            height={80}
            className="spinner-logo"
            priority
          />
        </div>
      </div>
    </div>
  );
}
