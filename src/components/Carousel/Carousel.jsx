import React, { useRef } from "react";
import styles from "./Carousel.module.css";

function Carousel({ data, renderComponent }) {
  const trackRef = useRef(null);

  const handlePrev = () => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: -360, behavior: "smooth" });
  };

  const handleNext = () => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: 360, behavior: "smooth" });
  };

  return (
    <div className={styles.wrapper}>
      <button
        type="button"
        aria-label="Previous"
        data-testid="carousel-prev"
        className={`${styles.navBtn} ${styles.prevBtn}`}
        onClick={handlePrev}
      >
        &lt;
      </button>

      <div ref={trackRef} className={styles.track} data-testid="carousel-track">
        {data.map((item) => (
          <div key={item.id} className={styles.slide}>
            {renderComponent(item)}
          </div>
        ))}
      </div>

      <button
        type="button"
        aria-label="Next"
        data-testid="carousel-next"
        className={`${styles.navBtn} ${styles.nextBtn}`}
        onClick={handleNext}
      >
        &gt;
      </button>
    </div>
  );
}

export default Carousel;