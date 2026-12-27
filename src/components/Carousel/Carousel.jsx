import React, { useEffect, useRef, useState } from "react";
import styles from "./Carousel.module.css";

function Carousel({ data, renderComponent }) {
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const syncButtons = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    syncButtons();
  }, [data]);

  const handlePrev = () => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: -720, behavior: "auto" });
    requestAnimationFrame(syncButtons);
  };

  const handleNext = () => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: 720, behavior: "auto" });
    requestAnimationFrame(syncButtons);
  };

  return (
    <div className={styles.wrapper}>
      {canPrev && (
        <button
          type="button"
          aria-label="Previous"
          data-testid="carousel-prev"
          className={`${styles.navBtn} ${styles.prevBtn}`}
          onClick={handlePrev}
        >
          &lt;
        </button>
      )}

      <div
        ref={trackRef}
        onScroll={syncButtons}
        className={styles.track}
        data-testid="carousel-track"
      >
        {data.map((item) => (
          <div key={item.id} className={styles.slide}>
            {renderComponent(item)}
          </div>
        ))}
      </div>

      {canNext && (
        <button
          type="button"
          aria-label="Next"
          data-testid="carousel-next"
          className={`${styles.navBtn} ${styles.nextBtn}`}
          onClick={handleNext}
        >
          &gt;
        </button>
      )}
    </div>
  );
}

export default Carousel;