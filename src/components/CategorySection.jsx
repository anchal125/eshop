import { GENDER_CATEGORIES } from "../constants/index.js";
import styles from "./CategorySection.module.css";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion.js";

gsap.registerPlugin(ScrollTrigger);

export const CategorySection = () => {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    (_, contextSafe) => {
      if (prefersReducedMotion) return;
      gsap.from(".card", {
        x: 800,
        rotation: 40,
        autoAlpha: 0,
        scrollTrigger: {
          trigger: ".card",
          start: "top 93%",
          end: "top 93%",
          scrub: 5,
        },
      });

      const cards = gsap.utils.toArray(".card");

      const handleMouseEnter = contextSafe((event) => {
        gsap.to(event.currentTarget, {
          scale: 1.02,
          boxShadow: "0px 12px 24px rgba(0, 0, 0, 0.2)",
          y: -14,
          rotation: 3,
          duration: 0.3,
          ease: "power2.out",
        });
      });

      const handleMouseLeave = contextSafe((event) => {
        gsap.to(event.currentTarget, {
          scale: 1,
          boxShadow: "0px 0px 0px rgba(0,0,0,0)",
          y: 0,
          rotation: 0,
          duration: 0.3,
          ease: "power2.out",
        });
      });

      cards.forEach((card) => {
        card.addEventListener("mouseenter", handleMouseEnter);
        card.addEventListener("mouseleave", handleMouseLeave);
      });

      return () => {
        cards.forEach((card) => {
          card.removeEventListener("mouseenter", handleMouseEnter);
          card.removeEventListener("mouseleave", handleMouseLeave);
        });
      };
    },
    {
      scope: containerRef,
      dependencies: [prefersReducedMotion],
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={containerRef} className={`cards ${styles.cards}`}>
      {GENDER_CATEGORIES.map((item, index) => (
        <div className={`card ${styles.card}`} key={index}>
          <img loading="lazy" src={item.image} alt="" />
          <div className={styles.text}>
            <p>{item.name}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
