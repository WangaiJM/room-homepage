import Hero from "../../components/Hero/Hero";

import Arrow from "../../assets/images/icon-arrow.svg";

import "./home.scss";

const Home = () => {
  return (
    <main>
      <section className="intro" aria-labelledby="introduction-title">
        <Hero />
        <div className="intro-info">
          <div className="intro-info__content">
            <h2 id="introduction-title">
              Discover innovative ways to decorate
            </h2>
            <p>
              We provide unmatched quality, comfort, and style for property
              owners across the country. Our experts combine form and function
              in bringing your vision to life. Create a room in your own style
              with our collection and make your property a reflection of you and
              what you love.
            </p>
          </div>
          <button className="btn">
            shop now
            <img src={Arrow} alt="" aria-hidden="true" />
          </button>
        </div>
      </section>
      <section className="about" aria-labelledby="about-title">
        <img
          src="./images/image-about-dark.jpg"
          alt="dark backgrond image contrast"
        />
        <div className="about-info">
          <h2 id="about-title">ABOUT OUR FURNITURE</h2>
          <p>
            Our multifunctional collection blends design and function to suit
            your individual taste. Make each room unique, or pick a cohesive
            theme that best express your interests and what inspires you. Find
            the furniture pieces you need, from traditional to contemporary
            styles or anything in between. Product specialists are available to
            help you create your dream space.
          </p>
        </div>
        <img
          src="./images/image-about-light.jpg"
          alt="light backgrond image contrast"
        />
      </section>
    </main>
  );
};
export default Home;
