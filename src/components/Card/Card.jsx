import React from "react";
import { Chip, Tooltip } from "@mui/material";
import styles from "./Card.module.css";

function Card({ data, type }) {
  const getImageSrc = () => data?.image || "";
  const getTitle = () => data?.title || "";
  const getChipLabel = () => {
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
    <Tooltip
      title={type === "album" ? `${data?.songs?.length ?? 0} songs` : ""}
      placement="top"
      arrow
    >
      <div className={styles.wrapper} data-testid="album-card">
        <div className={styles.card}>
          <img src={getImageSrc()} alt={getTitle()} className={styles.image} />
          <div className={styles.banner}>
            <Chip label={getChipLabel()} size="small" className={styles.chip} />
          </div>
        </div>
        <p className={styles.title}>{getTitle()}</p>
      </div>
    </Tooltip>
  );
}

export default Card;