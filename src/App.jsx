import { Route, Routes } from "react-router-dom";
import { useLocalStorageSync } from "./hooks/useLocalStorageSync";
import { SHIPPING_FORM_TEMPLATE } from "./constants";
import { useState } from "react";
import { Suspense, lazy } from "react";
import { ErrorPage } from "./pages/ErrorPage";
import {
  Loader,
  Modal,
  Login,
  Header,
  CustomCursor,
  ErrorBoundary,
} from "./components";
import { ShippingForm } from "./features/checkout/ShippingForm.jsx";
import { useModal } from "./context/modal/useModal.js";
import { deriveAddress } from "./utils/helpers";

const Home = lazy(() =>
  import("./pages/Home").then((module) => ({ default: module.Home })),
);
const Shop = lazy(() =>
  import("./pages/Shop").then((module) => ({ default: module.Shop })),
);
const Cart = lazy(() =>
  import("./pages/Cart").then((module) => ({ default: module.Cart })),
);
const WishList = lazy(() =>
  import("./pages/WishList").then((module) => ({ default: module.WishList })),
);
const Checkout = lazy(() =>
  import("./pages/Checkout").then((module) => ({ default: module.Checkout })),
);
const OrderSummary = lazy(() =>
  import("./pages/OrderSummary").then((module) => ({
    default: module.OrderSummary,
  })),
);
const About = lazy(() =>
  import("./pages/About").then((module) => ({ default: module.About })),
);
const Product = lazy(() =>
  import("./pages/Product").then((module) => ({ default: module.Product })),
);
const NotFound = lazy(() =>
  import("./pages/NotFound").then((module) => ({ default: module.NotFound })),
);

function getStoredValue(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [theme, setTheme] = useState(() => getStoredValue("theme", "light"));
  const [shippingFormData, setShippingFormData] = useState(() =>
    getStoredValue("shippingFormData", SHIPPING_FORM_TEMPLATE),
  );
  const [input, setInput] = useState("");
  const shippingAddress = deriveAddress(shippingFormData);
  const [name, setName] = useState("");
  const { activeModal, closeModal } = useModal();

  useLocalStorageSync("shippingFormData", shippingFormData);
  useLocalStorageSync("theme", theme);

  return (
    <div data-theme={theme} className="app">
      <a href="#main-content" className="skipLink">
        Skip to main content
      </a>
      <CustomCursor />

      {activeModal && (
        <Modal
          labelledBy={
            activeModal === "login" ? "login-modal-title" : "shipping-modal-title"
          }
          closeModal={closeModal}
          className={`${activeModal}Modal`}
        >
          {activeModal === "shipping" && (
            <ShippingForm
              shippingFormData={shippingFormData}
              setShippingFormData={setShippingFormData}
            />
          )}

          {activeModal === "login" && <Login setName={setName} />}
        </Modal>
      )}

      <Header
        name={name}
        input={input}
        setInput={setInput}
        theme={theme}
        setTheme={setTheme}
      />
      <main id="main-content" tabIndex={-1}>
        <ErrorBoundary>
          <Suspense fallback={<Loader message="Loading page..." />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route
                path="/shop"
                element={<Shop input={input} onClearSearch={() => setInput("")} />}
              />
              <Route
                path="/cart"
                element={<Cart shippingAddress={shippingAddress} />}
              />
              <Route path="/wishList" element={<WishList />} />
              <Route
                path="/checkout"
                element={
                  <Checkout
                    shippingFormData={shippingFormData}
                    shippingAddress={shippingAddress}
                  />
                }
              />
              <Route path="/order" element={<OrderSummary />} />
              <Route path="/about" element={<About />} />
              <Route path="/product/:name/:id" element={<Product />} />
              <Route path="/error" element={<ErrorPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  );
}

export default App;
