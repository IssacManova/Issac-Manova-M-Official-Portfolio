import { useEffect, useRef, useState } from "react";

/**
 * CursorGlow — a smooth, global cursor-following radial glow.
 *
 * Drop this once inside Home.jsx (or App.jsx).
 * It uses requestAnimationFrame + lerp so the orb silently
 * glides to the cursor, giving a fluid "magnetic" feel.
 */
export const CursorGlow = () => {
    const glowRef = useRef(null);
    const posRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
    const targetRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
    const rafRef = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const LERP = 0.072; // lower = smoother/slower, higher = snappier

        // Track raw mouse position
        const onMove = (e) => {
            targetRef.current = { x: e.clientX, y: e.clientY };
            if (!visible) setVisible(true);
        };
        window.addEventListener("mousemove", onMove);

        // RAF loop — lerp current position toward target
        const loop = () => {
            const cur = posRef.current;
            const target = targetRef.current;

            cur.x += (target.x - cur.x) * LERP;
            cur.y += (target.y - cur.y) * LERP;

            if (glowRef.current) {
                glowRef.current.style.left = `${cur.x}px`;
                glowRef.current.style.top = `${cur.y}px`;
            }

            rafRef.current = requestAnimationFrame(loop);
        };

        rafRef.current = requestAnimationFrame(loop);

        return () => {
            window.removeEventListener("mousemove", onMove);
            cancelAnimationFrame(rafRef.current);
        };
    }, []); // eslint-disable-line

    return (
        <>
            <style>{`
        .cursor-glow-orb {
          position: fixed;
          pointer-events: none;
          z-index: 9;
          border-radius: 50%;
          width: 380px;
          height: 380px;
          transform: translate(-50%, -50%);
          background: radial-gradient(
            circle,
            hsl(var(--primary) / 0.07) 0%,
            hsl(var(--primary) / 0.03) 45%,
            transparent 70%
          );
          transition: opacity 0.8s ease;
          will-change: left, top;
        }
        .cursor-glow-orb.visible { opacity: 1; }
        .cursor-glow-orb.hidden  { opacity: 0; }

        .cursor-glow-inner {
          position: fixed;
          pointer-events: none;
          z-index: 10;
          border-radius: 50%;
          width: 100px;
          height: 100px;
          transform: translate(-50%, -50%);
          background: radial-gradient(
            circle,
            hsl(var(--primary) / 0.12) 0%,
            transparent 70%
          );
          transition: opacity 0.8s ease;
          will-change: left, top;
        }
        .cursor-glow-inner.visible { opacity: 1; }
        .cursor-glow-inner.hidden  { opacity: 0; }
      `}</style>

            {/* Outer soft orb */}
            <div
                ref={glowRef}
                className={`cursor-glow-orb ${visible ? "visible" : "hidden"}`}
            />

            {/* Inner tight core — same position, faster LERP applied via JS below */}
            <InnerCore visible={visible} />
        </>
    );
};

/** Inner core tracks at a higher LERP (snappier) for a nice layered effect */
function InnerCore({ visible }) {
    const innerRef = useRef(null);
    const posRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
    const targetRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
    const rafRef = useRef(null);

    useEffect(() => {
        const LERP = 0.11;

        const onMove = (e) => {
            targetRef.current = { x: e.clientX, y: e.clientY };
        };
        window.addEventListener("mousemove", onMove);

        const loop = () => {
            const cur = posRef.current;
            const target = targetRef.current;
            cur.x += (target.x - cur.x) * LERP;
            cur.y += (target.y - cur.y) * LERP;
            if (innerRef.current) {
                innerRef.current.style.left = `${cur.x}px`;
                innerRef.current.style.top = `${cur.y}px`;
            }
            rafRef.current = requestAnimationFrame(loop);
        };
        rafRef.current = requestAnimationFrame(loop);

        return () => {
            window.removeEventListener("mousemove", onMove);
            cancelAnimationFrame(rafRef.current);
        };
    }, []);

    return (
        <div
            ref={innerRef}
            className={`cursor-glow-inner ${visible ? "visible" : "hidden"}`}
        />
    );
}
