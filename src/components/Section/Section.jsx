import React, { useState } from "react";
import { Tab, Tabs } from "@mui/material";
import Card from "../Card/Card";
import Carousel from "../Carousel/Carousel";
import styles from "./Section.module.css";

function Section({
  title,
  data,
  type,
  showToggle = true,
  filters = null,
  selectedFilterIndex = 0,
  onFilterChange = null,
}) {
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

      {Array.isArray(filters) && filters.length > 0 && onFilterChange && (
        <Tabs
          value={selectedFilterIndex}
          onChange={(_, idx) => onFilterChange(idx)}
          textColor="inherit"
          TabIndicatorProps={{
            style: { backgroundColor: "var(--color-primary)" },
          }}
          className={styles.tabs}
        >
          {filters.map((filter) => (
            <Tab
              key={filter.key ?? filter.label}
              label={filter.label}
              className={styles.tab}
            />
          ))}
        </Tabs>
      )}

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