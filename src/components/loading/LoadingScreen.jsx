import { LoadingScreenLabels as labels } from "../../data/loadingData";
import { PROFILE } from "../../data/profileData";
import { useEffect, useState } from "react";
import "./loading.css";

export default function LoadingScreen({ ready }) {
  const [phase, setPhase] = useState("loading");
  const [started] = useState(() => performance.now());
  useEffect(() => {
    if (phase !== "loading") return;
    const finish = () => setPhase("leaving");
    const timeout = setTimeout(finish, 6000);
    const skip = () => setPhase("hidden");
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      clearTimeout(timeout);
      window.removeEventListener("keydown", skip);
    };
  }, [phase]);

  useEffect(() => {
    if (phase === "hidden" || (!ready && phase === "loading")) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const leaving = phase === "leaving";
    const timer = setTimeout(() => setPhase(leaving ? "hidden" : "leaving"),
      reduced ? 0 : leaving ? 230 : Math.max(0, started + 4600 - performance.now()));
    return () => clearTimeout(timer);
  }, [phase, ready, started]);

  if (phase === "hidden") return null;
  return (
    <div className="camp-loader" data-phase={phase} role="status" onClick={() => setPhase("hidden")}>
      <div className="camp-entry" aria-hidden="true">
      <svg className="camp-emblem" viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <clipPath id="camp-disc"><circle cx="100" cy="100" r="87"/></clipPath>
          <linearGradient id="camp-sky" x2="0" y2="1">
            <stop stopColor="#142d50"/><stop offset=".63" stopColor="#ed996d"/><stop offset="1" stopColor="#ffdeac"/>
          </linearGradient>
        </defs>
        <g clipPath="url(#camp-disc)">
          <rect width="200" height="200" fill="url(#camp-sky)"/>
          <circle className="camp-sun" cx="121" cy="77" r="30" fill="#fff1c7"/>
          <path fill="#726881" d="M0 118 40 78 65 101 98 91 143 106 168 79 200 111V200H0Z"/>
          <path fill="#233955" d="M0 150 51 110 62 108 98 58 122 90 130 92 158 126 200 149V200H0Z"/>
          <path fill="#e4f3ff" d="M98 58 62 108 81 95 86 97 96 81 100 88 105 85 115 103 111 87 130 92 122 90Z"/>
          <path fill="#ffc28e" d="M98 58 105 85 115 103 111 87 130 92 122 90Z"/>
          <path fill="#132940" d="M0 91 48 118 62 116 115 147 200 101V200H0Z"/>
          <path fill="#081726" d="M0 141 56 159 113 133 126 134 169 108 200 105V200H0Z"/>
          <g className="camp-snow" fill="white">
            {Array.from({ length: 46 }, (_, i) => (
              <circle key={i} cx={(i * 73) % 200} cy={(i * i * 13 + i) % 235 - 35} r={0.6 + i % 3 * 0.35}/>
            ))}
          </g>
        </g>
        <circle cx="100" cy="100" r="95" stroke="#344b60" fill="none"/>

      </svg>
      </div>
      <strong>{PROFILE.name}<span>.</span></strong>
      <div className="camp-track" aria-hidden="true">
        <div className="camp-marker">
          <svg viewBox="0 0 36 28" fill="#ffb16f">
            <path d="M1 26 14 2 22 15 27 9 35 26Z"/>
            <path d="M9 12 14 2 20 12 15 10 13 13Z" fill="white"/>
          </svg>
        </div>
        {[0, 1, 2, 3, 4].map(step => (
          <i key={step} style={{ animationDelay: `${2850 + step * 240}ms` }} />
        ))}
      </div>
      <p>{labels.loading}<span>.</span><span>.</span><span>.</span></p>
    </div>
  );
}
