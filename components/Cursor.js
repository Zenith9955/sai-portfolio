"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
export default function Cursor() {
  const c = useRef(), r = useRef();
  useEffect(() => {
    const cx = gsap.quickTo(c.current, "x", { duration: .1 }), cy = gsap.quickTo(c.current, "y", { duration: .1 });
    const rx = gsap.quickTo(r.current, "x", { duration: .45, ease: "power3" }), ry = gsap.quickTo(r.current, "y", { duration: .45, ease: "power3" });
    const mv = (e) => { cx(e.clientX); cy(e.clientY); rx(e.clientX); ry(e.clientY); };
    const over = (e) => r.current.classList.toggle("big", !!e.target.closest("a,[data-cursor],button"));
    addEventListener("mousemove", mv); addEventListener("mouseover", over);
    return () => { removeEventListener("mousemove", mv); removeEventListener("mouseover", over); };
  }, []);
  return <><div ref={r} className="ring" /><div ref={c} className="cur" /></>;
}
