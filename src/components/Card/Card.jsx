import React from "react";
import styles from "./Card.module.css";

function Card({ data, type }) {
  const getImageSrc = () => data?.image || "";
  const getTitle = () => data?.title || "";
  const getPillText = () => {
    switch (type) {
      case "album":
        return `${data?.follows ?? 0} Follows`;
      case "song":
        return `${data?.likes ?? 0} Likes`;
      default:
        return "";
    }
  };

  return (
    <div className={styles.wrapper} data-testid="album-card">
      <div className={styles.card}>
        <img src={getImageSrc()} alt={getTitle()} className={styles.image} />
        <div className={styles.banner}>
          <span className={styles.pill}>{getPillText()}</span>
        </div>
      </div>
      <p className={styles.title}>{getTitle()}</p>
    </div>
  );
}

export default Card;