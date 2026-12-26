import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { SERVICE_CARDS } from "../constants/index.js";
import { useReducedMotion } from "../hooks/useReducedMotion.js";
import styles from "./InfoSection.module.css";

gsap.registerPlugin(ScrollTrigger);

export const InfoSection = () => {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReducedMotion) return;
      const cards = gsap.utils.toArray(".card");
      cards.forEach((card) => {
        gsap.from(card, {
          x: -1000,
          autoAlpha: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 92%",
            end: "top 92%",
            scrub: 5,
          },
        });
      });
    },
    {
      scope: containerRef,
      dependencies: [prefersReducedMotion],
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={containerRef} className={`cards ${styles.cards}`}>
      {SERVICE_CARDS.map((item, index) => (
        <div className={`card ${styles.card}`} key={index}>
          <span aria-hidden="true" style={{ fontSize: "2rem" }}>
            {item.icon}
          </span>
          <p>{item.title}</p>
          <small>{item.description}</small>
        </div>
      ))}
    </div>
  );
};
