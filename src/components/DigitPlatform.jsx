import "./DigitPlatform.css";
import logo3 from "../assets/ladyImage.png";

export default function DigitPlatform() {
  return (
    <section className="digit">
      <div className="digit-inner">
        {/* Left Content */}
        <div>
          <div className="digit-badge">
            <span>DIGIT</span>
            <small>by eGov Foundation</small>
          </div>
          <h2>
            Our open source <strong>technology-for-good platform</strong>
          </h2>
          <p>
            DIGIT, short for Digital Infrastructure for Governance, Inclusion
            and Transformation is eGov's open-source platform with reusable
            building blocks and shared data registries that can be used to
            build solutions in multiple sectors.
          </p>
          <a href="#" className="btn-outline-white">
            Explore the Platform
          </a>
        </div>

        {/* Right Image */}
        <div className="digit-img-wrap">
          <img
            src={logo3}
            alt="DIGIT Platform User"
            className="digit-img"
          />
        </div>
      </div>
    </section>
  );
}
