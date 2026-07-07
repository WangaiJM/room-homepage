import { useEffect, useState } from "react";
import "./hero.scss";
import Nav from "../Nav/Nav";

import nextBtn from "../../assets/images/icon-angle-right.svg";
import prevBtn from "../../assets/images/icon-angle-left.svg";

const Hero = () => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    try {
      fetch("./data.json")
        .then((res) => res.json())
        .then((data) => setImages(data));
    } catch (error) {
      console.log(error);
    }
  }, []);

  return (
    <section className="hero">
      <Nav />
      {images.map((image, index) => (
        <picture key={index}>
          <source media="(min-width: 40rem)" srcSet={image.desktop} />
          <img src={image.mobile} alt="" />
        </picture>
      ))}

      <button>
        <img src={prevBtn} alt="Previous Button" />
      </button>
      <button>
        <img src={nextBtn} alt="Next Button" />
      </button>
    </section>
  );
};
export default Hero;
