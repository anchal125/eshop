import { useCallback, useState } from "react";
import { ModalContext } from "./ModalContext.js";

export const ModalContextProvider = ({ children }) => {
  const [modalOpen, setModalOpen] = useState(null);

  const closeModal = useCallback(() => {
    setModalOpen(null);
  }, []);

  const contextValue = {
    modalOpen,
    setModalOpen,
    closeModal,
  };

  return (
    <ModalContext.Provider value={contextValue}>
      {children}
    </ModalContext.Provider>
  );
};
