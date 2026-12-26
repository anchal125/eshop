import { useEffect, useState } from "react";
import "./Loader.css";

export const Loader = ({ message = "Loading..." }) => {
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnnouncement(message);
    }, 100);

    return () => clearTimeout(timer);
  }, [message]);

  return (
    <>
      <div className="loader" aria-hidden="true" />

      <span role="status" className="visuallyHidden">
        {announcement}
      </span>
    </>
  );
};
