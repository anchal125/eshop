import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { FaSearch, FaShoppingCart, FaHeart } from "react-icons/fa";
import { MdLightMode, MdDarkMode } from "react-icons/md";
import { useSelector } from "react-redux";

import styles from "./Header.module.css";
import { useModal } from "../context/modal/useModal.js";
import { selectCartTotalUnits } from "../features/cart/cartSelectors.js";

export const Header = ({ input, setInput, name, theme, setTheme }) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { openModal } = useModal();
  const totalUnits = useSelector(selectCartTotalUnits);
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const handleSearch = () => {
    if (pathname !== "/shop") {
      navigate("/shop");
    }
  };

  return (
    <header>
      <div className={styles.topdiv}>
        <NavLink to="/">
          <img src="/logo.png" alt="Eshop" />
        </NavLink>

        <div className={styles.inputdiv}>
          <input
            value={input}
            type="text"
            placeholder="Search"
            aria-label="Search products"
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
          />

          <button
            type="button"
            onClick={handleSearch}
            aria-label="Search"
            style={{
              display: "flex",
              alignItems: "center",
              background: "transparent",
            }}
          >
            <FaSearch
              style={{ color: "rgb(164, 8, 123)" }}
              aria-hidden="true"
            />
          </button>
        </div>

        <div className={styles.sideLinks}>
          <button
            type="button"
            aria-label={`Switch to ${
              theme === "light" ? "dark" : "light"
            } mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            onClick={toggleTheme}
            style={{ cursor: "pointer" }}
          >
            {theme === "light" ? (
              <MdDarkMode size={18} aria-hidden="true" />
            ) : (
              <MdLightMode size={18} aria-hidden="true" />
            )}
          </button>

          <NavLink to="/wishList" aria-label="Wishlist">
            <FaHeart style={{ color: "red" }} aria-hidden="true" />
          </NavLink>

          <NavLink
            className={styles.cart}
            to="/cart"
            aria-label={`Cart (${totalUnits} ${totalUnits === 1 ? "item" : "items"})`}
          >
            <FaShoppingCart style={{ color: "blue" }} aria-hidden="true" />

            {totalUnits > 0 && (
              <small className={`accent ${styles.cartQuantity}`}>
                {totalUnits}
              </small>
            )}
          </NavLink>

          {name ? (
            <span>Hello, {name}</span>
          ) : (
            <button
              type="button"
              onClick={() => openModal("login")}
              style={{ cursor: "pointer" }}
            >
              Login | Register
            </button>
          )}
        </div>
      </div>

      <nav aria-label="Primary navigation">
        <div className={styles.bottomdiv}>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? styles.active : "")}
          >
            Home
          </NavLink>

          <NavLink
            to="/shop"
            className={({ isActive }) => (isActive ? styles.active : "")}
          >
            Shop
          </NavLink>

          <NavLink
            className={({ isActive }) => (isActive ? styles.active : "")}
            to="/about"
          >
            About
          </NavLink>
        </div>
      </nav>
    </header>
  );
};
