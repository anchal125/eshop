import { useCallback, useState } from "react";
import { ModalContext } from "./ModalContext.js";

export const ModalContextProvider = ({ children }) => {
  const [activeModal, setActiveModal] = useState(null);

  const openModal = useCallback((modal) => {
    setActiveModal(modal);
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  const contextValue = {
    activeModal,
    openModal,
    closeModal,
  };

  return (
    <ModalContext.Provider value={contextValue}>
      {children}
    </ModalContext.Provider>
  );
};
