import { supporters } from "../data/mockData";
import "./Supporters.css";
import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo2.png";
import logo3 from "../assets/logo3.png";
import logo4 from "../assets/logo4.png";
import logo5 from "../assets/logo5.png";

export default function Supporters() {
   const logos = [logo1, logo2, logo3, logo4, logo5];
  return (
   <section className="supporters">
      <div className="supporters-inner">
        <h2 className="section-title">
          Our <strong>Supporters</strong>
        </h2>

        <div className="supporter-logos">
          {logos.map((src, idx) => (
            <div className="supporter-item" key={idx}>
              <img src={src} alt={`Supporter ${idx + 1}`} className="supporter-logo" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
