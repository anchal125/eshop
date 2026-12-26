import styles from "./Cart.module.css";
import { CartProduct } from "../features/cart/CartProduct.jsx";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useContext } from "react";
import { ModalContext } from "../context/ModalContext.jsx";
import { calculateShippingFee, getCartItemKey } from "../utils/helpers.js";
import {
  selectCartProducts,
  selectCartLineCount,
  selectCartTotalUnits,
  selectCartSubtotal,
} from "../features/cart/cartSelectors.js";
import { useSelector } from "react-redux";

export const Cart = ({ shippingAddress }) => {
  const products = useSelector(selectCartProducts);
  const lineCount = useSelector(selectCartLineCount);
  const totalUnits = useSelector(selectCartTotalUnits);
  const subtotal = useSelector(selectCartSubtotal);
  const navigate = useNavigate();
  const { setModalOpen } = useContext(ModalContext);

  const shippingFee = calculateShippingFee(subtotal);
  const finalTotal = subtotal + shippingFee;

  const isCartEmpty = lineCount === 0;

  const toCheckout = () => {
    setModalOpen("shipping");
    navigate("/checkout");
    setTimeout(() => {
      toast.info("Fill your details to proceed");
    }, 2000);
  };

  return (
    <div>
      <h1 className="visuallyHidden">Shopping Cart</h1>

      {isCartEmpty ? (
        <big
          style={{ marginTop: "1rem", display: "block", textAlign: "center" }}
        >
          {" "}
          Your cart is empty. Please add items to make me happy.{" "}
          <span aria-hidden="true">😃</span>
        </big>
      ) : (
        <div className={styles.divisions}>
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
                <th>Remove</th>
              </tr>
            </thead>
            <tbody>
              {products.map((item) => (
                <CartProduct key={getCartItemKey(item)} item={item} />
              ))}
            </tbody>
          </table>

          <div className={styles.right}>
            <h2>Cart Total</h2>
            <p>Total Items: {totalUnits}</p>
            <p>Shipping: ${shippingFee}</p>
            <p>
              Shipping to: <b>{shippingAddress}</b>
            </p>
            <button
              onClick={() => {
                setModalOpen("shipping");
              }}
              style={{
                background: "transparent",
                color: "var(--accent-color)",
              }}
            >
              Change Shipping Address
            </button>
            <p>Total Price: ${finalTotal.toFixed(2)} </p>
            <button
              onClick={toCheckout}
              className={`accent ${styles.toCheckouBtn}`}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
