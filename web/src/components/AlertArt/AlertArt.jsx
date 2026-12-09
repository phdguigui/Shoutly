import img from "../../images/stage.png";
import alertSound from "../../sounds/twitch-sound-effect.mp3";
import styles from "./AlertArt.module.css";
import { useState, useEffect, useRef } from "react";

export function AlertArt() {
  const [show, setShow] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio(alertSound);
    audioRef.current.volume = 0.5;
  }, []);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setShow((previous) => !previous);
    }, 5000);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (!show || !audioRef.current) return;

    const audio = audioRef.current;
    audio.currentTime = 1;
    audio.play().catch(console.error);
  }, [show]);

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
