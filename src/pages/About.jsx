import styles from "./About.module.css";
import about from "../assets/about.webp";
import shopping from "../assets/shopping.mp4";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "../hooks/useReducedMotion.js";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";
gsap.registerPlugin(SplitText);

export const About = () => {
  const prefersReducedMotion = useReducedMotion();
  const titleRef = useRef(null);

  useGSAP(
    () => {
      if (!titleRef.current || prefersReducedMotion) return;
      const split = new SplitText(titleRef.current, { type: "chars, words" });

      gsap.from(split.chars, {
        y: 100,
        duration: 1,
        autoAlpha: 0,
        color: "purple",
        delay: 2.5,
        stagger: {
          amount: 0.5,
          from: "random",
        },
      });
    },
    { dependencies: [prefersReducedMotion], revertOnUpdate: true },
  );

  return (
    <div className={styles.about}>
      <video className={styles.bg} src={shopping} autoPlay loop muted></video>
      <div className={styles.overlay}></div>
      <h1 ref={titleRef} className="titleText">
        About Us
      </h1>
      <p>
        Welcome to eShop, a place to discover everyday essentials, explore new
        styles, and find products that fit your lifestyle. From clothing and
        jewellery to electronics, we bring a variety of products together in one
        place.
      </p>
      <p>
        We believe shopping should be simple and enjoyable. Explore categories,
        compare prices, save your favourites, and shop at your own pace with an
        experience designed for every screen.
      </p>
      <div className={styles.imgBox}>
        <img src={about} alt="" width={1200} height={733} />
      </div>
    </div>
  );
};
