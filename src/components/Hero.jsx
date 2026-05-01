import "./Hero.css";
import Navigation from "../assets/Navimage.png";
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        {/* Left Text */}
        <div className="hero-content">
          <h1>
            20 years of digital transformation in public service delivery
            <br />
            <strong>It's possible.</strong>
          </h1>
          <p>
            Catalysts. Ecosystem enablers. Problem Solvers. At eGov, we're
            driven by the power of open digital infrastructure and ecosystems
            to enable governments deliver accessible, inclusive and transparent
            services to every citizen.
          </p>
          <div className="hero-btns">
            <a href="#" className="btn-teal">Our Approach</a>
            <a href="#" className="btn-outline">Our Impact</a>
          </div>
        </div>

        {/* Right Image */}
        <div className="hero-img-wrap">
          <img
            src={Navigation}
            alt="Public servants and citizens"
          />
          <div className="hero-blob" />
        </div>
      </div>
    </section>
  );
}
