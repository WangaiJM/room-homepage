import { useEffect, useState } from "react";
import "./hero.scss";
import Nav from "../Nav/Nav";

import nextBtn from "../../assets/images/icon-angle-right.svg";
import prevBtn from "../../assets/images/icon-angle-left.svg";

const Hero = () => {
  const [images, setImages] = useState([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    fetch("./data.json")
      .then((res) => res.json())
      .then((data) => setImages(data));
  }, []);

  const handleNext = () => {
    setActive((prev) => {
      return prev === images.length - 1 ? 0 : prev + 1;
    });
  };

  const handlePrev = () => {
    setActive((prev) => {
      return prev === 0 ? images.length - 1 : prev - 1;
    });
  };

  return (
    <section className="hero">
      <Nav />
      <div className="hero-images">
        {images.map((image, index) => {
          const prevIndex = active === 0 ? images.length - 1 : active - 1;
          const nextIndex = active === images.length - 1 ? 0 : active + 1;

          let place;

          if (index === active) {
            place = "active";
          } else if (index === prevIndex) {
            place = "prev";
          } else if (index === nextIndex) {
            place = "next";
          } else {
            place = "hidden";
          }

          return (
            <picture
              key={index}
              className={place}
              aria-hidden={index !== active}
            >
              <source media="(min-width: 40rem)" srcSet={image.desktop} />
              <img src={image.mobile} alt="" aria-hidden="true" />
            </picture>
          );
        })}
      </div>

      <div className="btn-dir">
        <button
          className="btn  btn-prev"
          onClick={handlePrev}
          aria-label="Previous slide"
        >
          <img src={prevBtn} alt="Previous" />
        </button>
        <button
          className="btn  btn-next"
          onClick={handleNext}
          aria-label="Next slide"
        >
          <img src={nextBtn} alt="Next " />
        </button>
      </div>
    </section>
  );
};
export default Hero;
