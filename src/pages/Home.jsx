import gsap from "gsap";
import SplitText from "gsap/SplitText";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger);

import { HERO_IMAGES, CATEGORIES } from "../constants/index.js";
import styles from "./Home.module.css";
import { useGetProductsQuery } from "../features/products/productsApi.js";
import { Link, Navigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { HiCursorClick } from "react-icons/hi";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "../hooks/useReducedMotion.js";
import { useTextAnimation } from "../hooks/useTextAnimation.js";
import { Products } from "../features/products/components/Products.jsx";
import { Footer, InfoSection, CategorySection, ScrollText } from "../components/index.js";

const HeroPicture = ({ pictureRef, initialImage }) => (
  <picture ref={pictureRef} className={styles.picture}>
    <source
      srcSet={initialImage?.avifLow}
      type="image/avif"
      media="(max-width: 640px)"
    />
    <source
      srcSet={initialImage?.avifGood}
      type="image/avif"
      media="(max-width: 1920px)"
    />
    <img
      fetchPriority={initialImage ? "high" : "auto"}
      src={initialImage?.avifBest}
      className={styles.image}
      alt=""
    />
  </picture>
);

export const Home = () => {
  const { data, isLoading: loading, isError } = useGetProductsQuery();

  const products = data ?? [];
  const error = isError && data === undefined;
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
      const nextIndex = (index + 1) % HERO_IMAGES.length;

      const currentImg =
        activeRef.current === 1 ? img1Ref.current : img2Ref.current;

      const nextImg =
        activeRef.current === 1 ? img2Ref.current : img1Ref.current;

      const [mobile, desktop] = nextImg.querySelectorAll("source");
      const nextImage = HERO_IMAGES[nextIndex];
      mobile.srcset = nextImage.avifLow;
      desktop.srcset = nextImage.avifGood;
      nextImg.querySelector("img").src = nextImage.avifBest;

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

  if (error) {
    return <Navigate to="/error" replace />;
  }

  return (
    <div className={styles.home}>
      <section className={styles.firstSection}>
        <div className={styles.left}>
          <p className="accent">SHOP BY CATEGORY</p>
          <ul>
            {CATEGORIES.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className={styles.right}>
          <div className={styles.imageWrapper}>
            <HeroPicture pictureRef={img1Ref} initialImage={HERO_IMAGES[0]} />
            <HeroPicture pictureRef={img2Ref} />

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
