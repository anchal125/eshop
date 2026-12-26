import { useNavigate } from "react-router-dom";
import { CheckoutInfo } from "../features/checkout/CheckoutInfo.jsx";
import styles from "./Checkout.module.css";
import { toast } from "react-toastify";
import { calculateShippingFee, getCartItemKey } from "../utils/helpers.js";
import { useState } from "react";
import { resetCart } from "../features/cart/cartSlice.js";
import { useDispatch, useSelector } from "react-redux";
import {
  selectCartProducts,
  selectCartSubtotal,
} from "../features/cart/cartSelectors.js";

export const Checkout = ({ shippingFormData, shippingAddress }) => {
  const dispatch = useDispatch();
  const products = useSelector(selectCartProducts);
  const subtotal = useSelector(selectCartSubtotal);
  const [paymentMethod, setPaymentMethod] = useState(null);
  const navigate = useNavigate();
  const isCartEmpty = products.length === 0;
  const shippingFee = calculateShippingFee(subtotal);
  const finalTotal = subtotal + shippingFee;
  const handleSubmit = (e) => {
    e.preventDefault();

    if (isCartEmpty) {
      toast.error("Please add items to cart");
      return;
    }
    if (!paymentMethod) {
      toast.error("Select a Payment Method");
      return;
    }
    if (!shippingAddress) {
      toast.error("Fill shipping/billing details");
      return;
    }

    const orderData = {
      orderId: Date.now(),
      items: structuredClone(products),
      shippingAddress,
      shippingFee,
      totalPrice: finalTotal,
    };

    dispatch(resetCart());

    navigate("/order", {
      replace: true,
      state: {
        checkout: true,
        orderData,
      },
    });
    toast.info("Order placed");
  };

  return (
    <form onSubmit={handleSubmit} className={styles.checkout} noValidate>
      <h1>Checkout</h1>
      <div className={styles.divisions}>
        <div className={styles.checkoutLeft}>
          <CheckoutInfo
            shippingFormData={shippingFormData}
            setPaymentMethod={setPaymentMethod}
            paymentMethod={paymentMethod}
          />
        </div>

        <div className={styles.checkoutRight}>
          <h2>Order Summary</h2>
          {products.map((product) => (
            <div className={styles.product} key={getCartItemKey(product)}>
              <div className={styles.title}>
                <img loading="lazy" src={product.image} alt={product.title} />
                <div className={styles.info}>
                  <p>{product.title}</p>

                  {product.size && (
                    <p>
                      <small>Size: {product.size}</small>
                    </p>
                  )}

                  <small>
                    ${product.price.toFixed(2)} x {product.count}
                  </small>
                </div>
              </div>
              <p>${(product.price * product.count).toFixed(2)}</p>
            </div>
          ))}
          <b>Total Price: ${finalTotal.toFixed(2)}</b>
          <small>&nbsp;includes shipping</small>
          <button
            type="submit"
            className={`accent ${isCartEmpty || !paymentMethod ? styles.disabledBtn : ""}`}
          >
            Place an Order
          </button>
        </div>
      </div>
    </form>
  );
};
