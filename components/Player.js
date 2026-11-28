"use client";
import { useEffect, useRef, useState } from "react";

export const PLAYLIST = [
  { title: "Intro Beat", artist: "Sai Raj", src: "/music/intro-beat.mp3" },
];

export default function Player({ ready = false, docked = false }) {
  const a = useRef(null);
  const [i, setI] = useState(0);
  const [on, setOn] = useState(false);
  const [muted, setMuted] = useState(false);
  const [lay, setLay] = useState(null);
  const userMuted = useRef(false);
  const ctxRef = useRef(null);
  const hooked = useRef(false);
  const raf = useRef(0);
  const tr = PLAYLIST[i];

  /* ---- beat detector: bass hits drive --beat (0..1) on every [data-beat] element,
     which the light uses to dip like a fuse. The audio is only routed through
     the analyser once the AudioContext is really running, so sound can never go silent. ---- */
  const startBeat = async () => {
    const el = a.current;
    if (!el || hooked.current) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = ctxRef.current || (ctxRef.current = new AC());
      if (ctx.state !== "running") await ctx.resume();
      if (ctx.state !== "running" || hooked.current) return;
      hooked.current = true;
      const src = ctx.createMediaElementSource(el);
      const an = ctx.createAnalyser();
      an.fftSize = 256;
      an.smoothingTimeConstant = 0.55;
      src.connect(an);
      an.connect(ctx.destination);
      const targets = document.querySelectorAll("[data-beat]");
      const data = new Uint8Array(an.frequencyBinCount);
      let avg = 0, last = 0, v = 0;
      const tick = () => {
        an.getByteFrequencyData(data);
        let e = 0;
        for (let k = 1; k <= 6; k++) e += data[k];
        e /= 6 * 255;
        avg = avg * 0.95 + e * 0.05;
        const now = performance.now();
        if (e > avg * 1.22 + 0.05 && now - last > 170) { v = 1; last = now; }
        v *= 0.86;
        const s = v < 0.01 ? "0" : v.toFixed(3);
        targets.forEach((t) => t.style.setProperty("--beat", s));
        raf.current = requestAnimationFrame(tick);
      };
      tick();
    } catch (err) { /* no analyser: the light still blinks on its own timer */ }
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  /* ---- layout: CD slides out from behind the cover like a record sleeve, then glides to the bottom-right corner ---- */
  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth, h = window.innerHeight;
      const mobile = w <= 800;
      const D = mobile ? 58 : 68;                       // docked size

      // cover geometry (must match .hero / .album-cover in CSS)
      const coverW = mobile ? w * 0.92 * 0.78 : Math.min(h * 0.68, 560);
      const coverH = mobile ? h * 0.78 : coverW;
      const coverL = mobile ? w * 0.04 : w * 0.17;
      const coverT = (h - coverH) / 2;
      const coverR = coverL + coverW;

      // record-sleeve look: disc almost as tall as the cover, about half slid out on the right
      const S = mobile ? w * 0.36 : coverH * 0.94;
      const out = mobile ? Math.min(0.62, (w - 8 - coverR) / S) : 0.47;   // share of the disc outside the cover
      setLay({
        S, D, k: D / S,
        x0: coverR - S * (1 - out),
        y0: coverT + (coverH - S) / 2,
        x1: w - D - 24,                                 // bottom-right corner
        y1: h - D - 24,
      });
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  const vars = lay && {
    "--S": lay.S + "px",
    "--x0": lay.x0 + "px",
    "--y0": lay.y0 + "px",
    "--x1": lay.x1 + "px",
    "--y1": lay.y1 + "px",
    "--k": lay.k,
  };

  /* ---- start the song right after the PLAY click ---- */
  useEffect(() => {
    const el = a.current;
    if (!ready || !el) return;
    el.volume = 0.8;
    el.muted = false;
    setMuted(false);

    el.play()
      .then(() => { setOn(true); startBeat(); })
      .catch(() => {
        el.muted = true;
        setMuted(true);
        el.play().then(() => setOn(true)).catch(() => {});
      });

    const events = ["pointerdown", "click", "keydown", "touchstart"];
    const unlock = () => {
      if (userMuted.current) return;
      el.muted = false;
      setMuted(false);
      if (el.paused) el.play().then(() => setOn(true)).catch(() => {});
      startBeat();
      if (!el.paused && !el.muted) events.forEach((e) => window.removeEventListener(e, unlock));
    };
    events.forEach((e) => window.addEventListener(e, unlock, { passive: true }));
    return () => events.forEach((e) => window.removeEventListener(e, unlock));
  }, [ready]);

  useEffect(() => {
    const el = a.current;
    if (!ready || !el || !on) return;
    el.play().catch(() => {});
  }, [i]);

  const toggleMute = () => {
    const el = a.current;
    if (!el) return;
    if (el.paused) {
      userMuted.current = false;
      el.muted = false;
      setMuted(false);
      el.play().then(() => setOn(true)).catch(() => {});
      return;
    }
    const next = !el.muted;
    userMuted.current = next;
    el.muted = next;
    setMuted(next);
  };

  const handleEnded = () => setI((prev) => (prev + 1) % PLAYLIST.length);
  const handleError = () => { if (i !== 0) setI(0); };

  return (
    <>
      <audio
        ref={a}
        src={tr.src}
        preload="auto"
        loop={PLAYLIST.length === 1}
        onEnded={handleEnded}
        onError={handleError}
        onPlay={() => { setOn(true); startBeat(); }}
        onPause={() => setOn(false)}
      />

      <div className={`cd-dock ${ready ? "ready" : ""} ${docked ? "docked" : ""}`} style={vars} data-cursor>
        <div className="cd-body">
          <div className={`disc ${on ? "spin" : ""}`} onClick={toggleMute} title={tr.title}>
            <span className="disc-label">
              <img src="/images/clouds.png" alt="" draggable="false" />
              <b>S</b>
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        style={vars}
        className={`mute-btn ${docked ? "show" : ""} ${muted ? "is-muted" : ""}`}
        onClick={toggleMute}
        aria-label={muted ? "Unmute audio" : "Mute audio"}
        title={muted ? "Unmute" : "Mute"}
      >
        {muted ? (
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
          </svg>
        )}
      </button>
    </>
  );
}