import { useMedia } from "react-use";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export const useReducedMotion = () => {
  return useMedia(REDUCED_MOTION_QUERY);
};
