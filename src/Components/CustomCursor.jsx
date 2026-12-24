import gsap from "gsap";
import styles from "./CustomCursor.module.css";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { useMedia } from "react-use";
import { useReducedMotion } from "../hooks/useReducedMotion.js";

export const CustomCursor = () => {
  const cursorRef = useRef();
  const prefersReducedMotion = useReducedMotion();
  const hasFinePointer = useMedia("(hover: hover) and (pointer: fine)");

  const showCursor = hasFinePointer && !prefersReducedMotion;

  useGSAP(
    () => {
      if (!showCursor) return;

      const cursor = cursorRef.current;
      if (!cursor) return;

      const options = { duration: 1, ease: "back.out" };
      const xTo = gsap.quickTo(cursor, "x", options);
      const yTo = gsap.quickTo(cursor, "y", options);

      const handleMove = (e) => {
        xTo(e.clientX + 10);
        yTo(e.clientY + 10);
      };

      window.addEventListener("mousemove", handleMove);

      return () => {
        window.removeEventListener("mousemove", handleMove);
      };
    },
    {
      dependencies: [showCursor],
      revertOnUpdate: true,
    },
  );

  if (!showCursor) return null;

  return (
    <div ref={cursorRef} aria-hidden="true" className={styles.cursor}></div>
  );
};
