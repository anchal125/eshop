import { Link, useLocation, useNavigate } from "react-router-dom";
import styles from "./OrderSummary.module.css";
import { getCartItemKey } from "../utils/helpers.js";
import { useEffect } from "react";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import { toast } from "react-toastify";

const isValidOrder = (order) => {
  return (
    Number.isFinite(order?.orderId) &&
    Array.isArray(order.items) &&
    order.items.length > 0 &&
    order.items.every(
      (item) =>
        item?.id != null &&
        typeof item.title === "string" &&
        Number.isFinite(item.price) &&
        item.price >= 0 &&
        Number.isInteger(item.count) &&
        item.count > 0 &&
        (item.size == null || typeof item.size === "string"),
    ) &&
    typeof order.shippingAddress === "string" &&
    order.shippingAddress.trim() !== "" &&
    Number.isFinite(order.shippingFee) &&
    order.shippingFee >= 0 &&
    Number.isFinite(order.totalPrice) &&
    order.totalPrice >= 0
  );
};

export const OrderSummary = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { checkout, orderData } = location.state || {};
  const hasValidOrder = checkout === true && isValidOrder(orderData);

  const { width, height } = useWindowSize();

  useEffect(() => {
    if (!hasValidOrder) {
      toast.error("Order details are unavailable.", {
        toastId: "invalid-order",
      });

      navigate("/checkout", { replace: true });
    }
  }, [hasValidOrder, navigate]);

  if (!hasValidOrder) {
    return null;
  }

  return (
    <div className={styles.orderpg}>
      <Confetti
        width={width}
        height={height}
        recycle={false}
        numberOfPieces={300}
      />
      <big>Thank you for your order</big>
      <p>Your order has been placed successfully.</p>
      <div className={styles.orderSummary}>
        <p>
          <b>Order Summary</b>
        </p>
        <p>Order no: {orderData.orderId}</p>

        <p>
          <b>Shipping info</b>
        </p>
        <p>{orderData.shippingAddress}</p>

        <p>
          <b>Shipping Fee</b>
        </p>
        <p>${orderData.shippingFee}</p>

        <p>
          <b>Items Ordered</b>
        </p>
        {orderData.items.map((item) => (
          <p key={getCartItemKey(item)}>
            {item.title}
            {item.size && ` (Size: ${item.size})`} x{item.count}{" "}
            <b>${item.price.toFixed(2)}</b>
          </p>
        ))}

        <p>
          <b>Total Price: ${orderData.totalPrice.toFixed(2)}</b>
        </p>
      </div>
      )
      <Link to="/shop">
        <button className="accent">Continue Shipping</button>
      </Link>
    </div>
  );
};
