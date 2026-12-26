import { useDispatch } from "react-redux";
import { addToCart, decrementCount, removeFromCart } from "./cartSlice.js";
import styles from "../../pages/Cart.module.css";
import { toast } from "react-toastify";

export const CartProduct = ({ item }) => {
  const dispatch = useDispatch();
  const itemLabel = item.size ? `${item.title}, size ${item.size}` : item.title;
  return (
    <tr>
      <td>
        <div className={styles.cartProduct}>
          <img src={item.image} alt="" />
          <div>
            <p>{item.title}</p>
            {item.size && <small>Size: {item.size}</small>}
          </div>
        </div>
      </td>
      <td>${item.price.toFixed(2)}</td>
      <td>
        <div className={styles.changeQuantity}>
          <button
            aria-label={`Increase quantity of ${itemLabel}`}
            onClick={() => dispatch(addToCart(item))}
          >
            <span aria-hidden="true">+</span>
          </button>
          <span style={{ textAlign: "center" }}>{item.count}</span>
          <button
            aria-label={`Decrease quantity of ${itemLabel}`}
            onClick={() => dispatch(decrementCount(item))}
          >
            <span aria-hidden="true">-</span>
          </button>
        </div>
      </td>
      <td>${(item.count * item.price).toFixed(2)}</td>
      <td style={{ cursor: "pointer", userSelect: "none" }}>
        <button
          aria-label={`remove ${itemLabel} from cart`}
          style={{ background: "transparent" }}
          onClick={() => {
            dispatch(removeFromCart(item));
            toast(`${itemLabel} removed from cart`);
          }}
        >
          <span aria-hidden="true">🗑️</span>
        </button>
      </td>
    </tr>
  );
};
