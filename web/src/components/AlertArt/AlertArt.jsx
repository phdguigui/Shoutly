import img from "../../images/stage.png";
import alertSound from "../../sounds/twitch-sound-effect.mp3";
import styles from "./AlertArt.module.css";
import { HubConnectionBuilder } from "@microsoft/signalr";
import { useState, useEffect, useRef } from "react";

export function AlertArt({ streamerCode }) {
  const [show] = useState(true);
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio(alertSound);
    audioRef.current.volume = 0.5;
  }, []);

  useEffect(() => {
    let disposed = false;

    const connection = new HubConnectionBuilder()
      .withUrl("https://localhost:7102/overlay-hub")
      .withAutomaticReconnect()
      .build();

    connection.on("Resub", () => {
      console.log("Received event: Resub");
    });

    const startConnection = async () => {
      try {
        await connection.start();

        if (disposed) {
          await connection.stop();
          return;
        }

        console.log("Connected to SignalR!");

        await connection.invoke("JoinStreamer", streamerCode);

        console.log("Joined streamer group!");
      } catch (err) {
        if (!disposed) {
          console.error("SignalR error:", err);
        }
      }
    };

    startConnection();

    return () => {
      disposed = true;
      connection.stop();
    };
  }, [streamerCode]);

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
