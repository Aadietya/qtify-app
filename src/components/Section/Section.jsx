import React, { useState } from "react";
import Card from "../Card/Card";
import Carousel from "../Carousel/Carousel";
import styles from "./Section.module.css";

function Section({ title, data, type, showToggle = true }) {
  const [carouselToggle, setCarouselToggle] = useState(true);

  const handleToggle = () => {
    setCarouselToggle((prev) => !prev);
  };

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {showToggle && (
          <button
            type="button"
            className={styles.toggleBtn}
            onClick={handleToggle}
          >
            {carouselToggle ? "Show All" : "Collapse"}
          </button>
        )}
      </div>

      {carouselToggle ? (
        <Carousel
          data={data}
          renderComponent={(item) => <Card data={item} type={type} />}
        />
      ) : (
        <div className={styles.grid}>
          {data.map((item) => (
            <Card key={item.id} data={item} type={type} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Section;