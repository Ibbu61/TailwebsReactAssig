import "./About.css";
import test1 from "../assets/testimonial1.png";
import test2 from "../assets/testimonial2.png";
const testimonials = [
  {
    id: 1,
    img: test1,
    quote:
      '"Digital services have transformed how I access government schemes — from weeks of paperwork to minutes."',
    person: "— Ramesh, Farmer, Odisha",
  },
  {
    id: 2,
    img: test2,
    quote:
      '"I used to travel 40 km for my daughter\'s birth certificate. Now it\'s done from the village panchayat itself."',
    person: "— Savita Devi, Homemaker, Bihar",
  },
];

export default function About() {
  return (
    <section className="about">
      <div className="about-inner">
       
        <div className="about-header">
          <h2 className="section-title">
            20 years of reimagining for citizens and{" "}
            <strong>sustaining change</strong>
          </h2>
          <p className="section-muted" style={{ marginTop: "0.75rem", lineHeight: 1.75 }}>
            Technology is powerful but is only one piece of the puzzle. The
            collective energy of local networks to solve real problems needs to
            be tapped into.
          </p>
        </div>

       
        <div className="quote-cards">
          {testimonials.map((t) => (
            <div className="quote-card" key={t.id}>
              <img src={t.img} alt="Citizen story" />
              <p>{t.quote}</p>
              <div className="person">{t.person}</div>
            </div>
          ))}
        </div>

        <div className="about-cta">
          <a href="#" className="btn-outline">About Us</a>
        </div>
      </div>
    </section>
  );
}
