import gsap from "gsap";
import SplitText from "gsap/SplitText";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger);

import { heroImages as images } from "../constants";
import { categories } from "../constants";
import styles from "./Home.module.css";
import { useGetProducts } from "../hooks/useGetProducts";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { HiCursorClick } from "react-icons/hi";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "../hooks/useReducedMotion.js";
import { useTextAnimation } from "../hooks/useTextAnimation";
import {
  Footer,
  Products,
  InfoSection,
  CategorySection,
  ScrollText,
} from "../Components";

export const Home = () => {
  const { products, loading, error } = useGetProducts();
  const navigate = useNavigate();
  const img1Ref = useRef();
  const img2Ref = useRef();
  const [index, setIndex] = useState(0);
  const activeRef = useRef(1);
  const welcomeTextRef = useRef();
  const prefersReducedMotion = useReducedMotion();

  useTextAnimation(!loading, true);

  useGSAP(
    () => {
      if (!welcomeTextRef.current || prefersReducedMotion) return;

      const split = new SplitText(welcomeTextRef.current, { type: "chars" });

      gsap.fromTo(
        split.chars,
        { opacity: 0 },
        {
          opacity: 1,
          stagger: 0.09,
          duration: 0.4,
          ease: "power3.out",
          delay: 2.5,
          repeat: -1,
          repeatDelay: 1,
          yoyo: true,
        },
      );
    },
    { dependencies: [prefersReducedMotion], revertOnUpdate: true },
  );

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (index + 1) % images.length;

      const currentImg =
        activeRef.current === 1 ? img1Ref.current : img2Ref.current;

      const nextImg =
        activeRef.current === 1 ? img2Ref.current : img1Ref.current;

      nextImg.querySelector("img").src = images[nextIndex].avifBest;

      nextImg.querySelectorAll("source")[0].srcset = images[nextIndex].avifLow;

      nextImg.querySelectorAll("source")[1].srcset = images[nextIndex].avifGood;

      gsap.set(nextImg, { opacity: 0, scale: 1.1, x: "100%" });

      gsap.to(currentImg, {
        opacity: 0,
        scale: 1,
        duration: 1,
        x: "-100%",
        ease: "power2.in",
      });

      gsap.to(nextImg, {
        opacity: 1,
        scale: 1,
        duration: 1,
        x: 0,
        ease: "power3.out",
      });

      activeRef.current = activeRef.current === 1 ? 2 : 1;

      setIndex(nextIndex);
    }, 3000);

    return () => clearInterval(interval);
  }, [index]);

  useEffect(() => {
    if (error) {
      navigate("/error");
    }
  }, [error, navigate]);

  if (error) {
    return null;
  }

  return (
    <div className={styles.home}>
      <section className={styles.firstSection}>
        <div className={styles.left}>
          <p className="accent">SHOP BY CATEGORY</p>
          <ul>
            {categories.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className={styles.right}>
          <div className={styles.imageWrapper}>
            <picture ref={img1Ref} className={styles.picture}>
              <source
                srcSet={images[0].avifLow}
                type="image/avif"
                media="(max-width:640px)"
              />

              <source
                srcSet={images[0].avifGood}
                type="image/avif"
                media="(max-width:1920px)"
              />

              <source srcSet={images[0].avifBest} type="image/avif" />

              <img
                fetchPriority="high"
                src={images[0].avifGood}
                className={styles.image}
                alt=""
              />
            </picture>

            <picture ref={img2Ref} className={styles.picture}>
              <source srcSet="" type="image/avif" />
              <source srcSet="" type="image/avif" />
              <img className={styles.image} alt="" />
            </picture>

            <div className={styles.gradientOverlay}></div>
          </div>
          <div className={styles.text}>
            <small>Anchal| e-Shop</small>
            <h1 ref={welcomeTextRef}>WELCOME TO E-SHOP</h1>
            <p>MILLION+ PRODUCTS</p>
            <Link to="/shop" className={`accent ${styles.shopNow}`}>
              SHOP NOW
            </Link>
            <HiCursorClick
              className={styles.cursor}
              size={23}
              style={{ position: "relative", right: "8px", top: "25px" }}
            />
          </div>
        </div>
      </section>

      <ScrollText />

      <InfoSection />

      <CategorySection />

      <div role="status" className={loading ? styles.products : undefined}>
        {loading ? "Loading products..." : ""}
      </div>

      {!loading && (
        <>
          <div className={styles.products}>
            <h2 className="animateText">Top Products</h2>

            <Products products={products.slice(0, 5)} />
          </div>

          <div className={styles.products}>
            <h2 className="animateText">Shop</h2>

            <Products products={products} />
          </div>
        </>
      )}
      <Footer />
    </div>
  );
};
