import { useContext } from "react";
import { ModalContext } from "./ModalContext.js";

export const useModal = () => {
  const context = useContext(ModalContext);

  if (context === undefined) {
    throw new Error("useModal must be used within a ModalContextProvider");
  }

  return context;
};
