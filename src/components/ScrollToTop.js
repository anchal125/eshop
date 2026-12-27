import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useModal } from "../context/modal/useModal.js";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const { activeModal } = useModal();

  const previousPathname = useRef(pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (previousPathname.current === pathname) return;

    if (activeModal) return;

    previousPathname.current = pathname;

    const mainContent = document.getElementById("main-content");

    mainContent?.focus({ preventScroll: true });
  }, [pathname, activeModal]);

  return null;
};

export default ScrollToTop;
