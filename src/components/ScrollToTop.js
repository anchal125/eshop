import { useContext, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { ModalContext } from "../context/ModalContext";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const { modalOpen } = useContext(ModalContext);

  const previousPathname = useRef(pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (previousPathname.current === pathname) return;

    if (modalOpen) return;

    previousPathname.current = pathname;

    const mainContent = document.getElementById("main-content");

    mainContent?.focus({ preventScroll: true });
  }, [pathname, modalOpen]);

  return null;
};

export default ScrollToTop;
