"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./quote.module.css";

// Light centers in the original 2172 × 724 photograph, radius, cycle and phase in seconds.
const windows = [
  [1118, 433, 11, 6.3, 1.2], [1167, 439, 9, 4.7, 3.1], [1193, 424, 8, 8.6, 3.3],
  [1209, 459, 11, 7.4, 6.7], [1225, 458, 8, 5.2, 1.5], [1242, 457, 13, 6.1, 2.8],
  [1273, 483, 10, 8.3, 1.7], [1284, 451, 12, 5.7, 4.3], [1313, 479, 13, 7.7, 3.4],
  [1328, 418, 9, 6.5, 5.7], [1329, 464, 10, 4.9, 2.3], [1348, 474, 12, 9.1, 1.6],
  [1402, 459, 11, 6.9, 3.8], [1440, 442, 9, 5.4, 1.1], [1448, 457, 12, 8.1, 5.5],
  [1474, 459, 12, 7.1, 1.4], [1475, 490, 9, 5.9, 3.9], [1515, 456, 11, 7.9, 4.1],
];

export default function QuoteLandscape({ hero = false }: { hero?: boolean }) {
  const landscape = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(landscape.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={landscape} data-hero={hero} className={styles.landscape} aria-hidden="true">
        <div className={styles.panorama}>
          <Image
            src="/images/last-ten-leads.webp"
            alt=""
            fill
            loading={hero ? "eager" : "lazy"}
            fetchPriority={hero ? "high" : "auto"}
            sizes={hero
              ? "(max-width: 799px) 224vw, (max-width: 1399px) 1960px, 148vw"
              : "(max-width: 699px) 216vw, (max-width: 1040px) 1248px, 120vw"}
          />
          <svg className={styles.lights} viewBox="0 0 2172 724" data-playing={visible && !paused}>
            <defs>
              <radialGradient id="valley-light">
                <stop stopColor="#fffef3" />
                <stop offset=".12" stopColor="#fff5cf" />
                <stop offset=".22" stopColor="#ffbc68" stopOpacity=".52" />
                <stop offset=".56" stopColor="#ff9e46" stopOpacity=".15" />
                <stop offset="1" stopColor="#ff8838" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="truck-glow">
                <stop stopColor="#ffb04c" />
                <stop offset=".2" stopColor="#ff4214" stopOpacity=".88" />
                <stop offset=".5" stopColor="#ff210a" stopOpacity=".32" />
                <stop offset="1" stopColor="#ff1607" stopOpacity="0" />
              </radialGradient>
            </defs>
            <g fill="url(#valley-light)">
              {windows.map(([x, y, radius, duration, phase]) => (
                <circle
                  key={x} cx={x} cy={y} r={radius}
                  className={styles.window}
                  style={{ animationDuration: `${duration}s`, animationDelay: `-${phase}s` }}
                />
              ))}
              <circle r="10" className={styles.nearRoad} />
              <circle r="8" className={styles.farRoad} />
            </g>
            <g fill="url(#truck-glow)" className={styles.taillight}>
              <ellipse cx="1948" cy="432" rx="52" ry="61" />
              <ellipse cx="1949" cy="477" rx="28" ry="5" opacity=".46" />
            </g>
          </svg>
        </div>
      </div>
      <button
        type="button"
        className={styles.motion}
        aria-label={paused ? "Play city lights" : "Pause city lights"}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </>
  );
}
