import img from "../../images/stage.png";
import styles from "./AlertArt.module.css";
import { useState, useEffect } from "react";

export function AlertArt() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    setInterval(() => {
      setShow((prev) => !prev);
    }, 2000);
  }, []);

  return (
    <div>
      {show && (
        <div className={styles.alertArt}>
          <img src={img} className={styles.alertArtImage} />
        </div>
      )}
    </div>
  );
}
