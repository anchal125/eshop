import { useContext } from "react";
import { Accordian } from "../../components/Accordian.jsx";
import { AccordianItem } from "../../components/AccordianItem.jsx";
import styles from "./CheckoutInfo.module.css";
import { ModalContext } from "../../context/ModalContext";

export const CheckoutInfo = ({
  shippingFormData,
  setPaymentMethod,
  paymentMethod,
}) => {
  const { setModalOpen } = useContext(ModalContext);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setModalOpen("shipping");
        }}
        style={{ background: "transparent", color: "var(--accent-color)" }}
      >
        Change Shipping/Billing Info
      </button>
      <Accordian defaultActive={2} multiple={false}>
        <AccordianItem className={styles.accordianItem}>
          <h2>Billing Information</h2>
          {Object.values(shippingFormData)
            .slice(0, 4)
            .map((item) => (
              <p>
                <b>{item.label}</b>: {item.value}
              </p>
            ))}
        </AccordianItem>

        <AccordianItem className={styles.accordianItem}>
          <h2>Shipping Information</h2>
          {Object.values(shippingFormData)
            .slice(4)
            .map((item) => (
              <p>
                <b>{item.label}</b>: {item.value}
              </p>
            ))}
        </AccordianItem>

        <AccordianItem className={styles.accordianItem}>
          <h2>Payment Option</h2>
          {
            <>
              <label htmlFor="upi">UPI</label>
              <input
                style={{ marginLeft: ".2rem" }}
                id="upi"
                value="upi"
                type="radio"
                name="payment"
                checked={paymentMethod === "upi"}
                onChange={(e) => setPaymentMethod(e.target.value)}
                required
              />
              <label htmlFor="cod"> COD</label>
              <input
                style={{ marginLeft: ".2rem" }}
                id="cod"
                value="cod"
                type="radio"
                name="payment"
                checked={paymentMethod === "cod"}
                onChange={(e) => {
                  setPaymentMethod(e.target.value);
                }}
                required
              />
            </>
          }
        </AccordianItem>
      </Accordian>
    </>
  );
};
