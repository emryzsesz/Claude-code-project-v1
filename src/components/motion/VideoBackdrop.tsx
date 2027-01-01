"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, MotionValue } from "framer-motion";
import { useMotionTier } from "@/lib/useMotionTier";

type NetworkInformation = {
  saveData?: boolean;
  effectiveType?: string;
  addEventListener?: (type: string, cb: () => void) => void;
  removeEventListener?: (type: string, cb: () => void) => void;
};

function getConnection(): NetworkInformation | undefined {
  return (navigator as Navigator & { connection?: NetworkInformation })
    .connection;
}

function subscribeConnection(callback: () => void) {
  const connection = getConnection();
  connection?.addEventListener?.("change", callback);
  return () => connection?.removeEventListener?.("change", callback);
}

function getLowDataSnapshot(): boolean {
  const connection = getConnection();
  return Boolean(
    connection?.saveData ||
      /(^|-)2g$|^3g$/.test(connection?.effectiveType ?? "")
  );
}

function getLowDataServerSnapshot(): boolean {
  return false;
}

/**
 * Shared video-with-fallback layer used by the hero and every full
 * viewport service section. Mounts on every device, touch included, for
 * every visitor except reduced motion. Autoplay, muted, loop, and
 * playsinline are plain HTML attributes, the same on mobile and desktop:
 * muted is what lets autoplay run on iOS, so no JavaScript play call is
 * needed anywhere. If a browser declines to autoplay regardless, the
 * poster image is what shows, which is the correct native fallback, not
 * something this component needs to detect or work around.
 */
export default function VideoBackdrop({
  src,
  poster,
  parallaxY,
  breathe = false,
  onReady,
}: {
  src: string;
  poster?: string;
  parallaxY?: MotionValue<string>;
  breathe?: boolean;
  onReady?: (ready: boolean) => void;
}) {
  const tier = useMotionTier();
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [nearViewport, setNearViewport] = useState(false);
  const [inView, setInView] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Visitors on Data Saver or a slow connection get the poster image only,
  // so a multi megabyte video never costs them data or speed.
  const lowData = useSyncExternalStore(
    subscribeConnection,
    getLowDataSnapshot,
    getLowDataServerSnapshot
  );

  // Only fetch a video once it is close to the screen, and pause it when it
  // scrolls away, so the home page does not download and decode four
  // full screen videos at the same time.
  useEffect(() => {
    const node = wrapperRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setNearViewport(true);
      setInView(true);
      return;
    }
    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNearViewport(true);
      },
      { rootMargin: "400px 0px" }
    );
    const visible = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    near.observe(node);
    visible.observe(node);
    return () => {
      near.disconnect();
      visible.disconnect();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (inView) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [inView, nearViewport]);

  const showVideo = tier === "full" && !failed && !lowData && nearViewport;

  return (
    <div ref={wrapperRef} className="absolute inset-0 overflow-hidden">
      {lowData && poster && tier === "full" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={poster}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      {showVideo && (
        <motion.video
          ref={videoRef}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${breathe ? "animate-breathe" : ""}`}
          style={{ opacity: ready ? 1 : 0, y: parallaxY }}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster={poster}
          onCanPlay={() => {
            setReady(true);
            onReady?.(true);
          }}
          onError={() => setFailed(true)}
        >
          <source src={src} type="video/mp4" />
          <source src={src.replace(/\.mp4$/, ".webm")} type="video/webm" />
        </motion.video>
      )}
    </div>
  );
}
