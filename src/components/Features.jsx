import { useState } from "react";
import { FEATURE_TABS } from "../data/mockData";
import "./Features.css";
import boximg from "../assets/boximg.png";
import boximg2 from "../assets/boximg2.png";

const featureCards = [
  {
    num: "210+",
    label: "ULBs LIVE with DIGIT across India",
    desc: "Building resilient urban infrastructure with open-source digital tools.",
    img: boximg,
    alt: "Urban governance",
    className: "",
  },
  {
    num: "2 Bn",
    label: "Citizens benefiting from eGov solutions",
    desc: "Transforming finance systems to ensure last-mile transparency and accountability.",
    img: boximg2,
    alt: "Public finance",
    className: "alt",
  },
];

export default function Features() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="features">
      <div className="features-inner">
      
        <div>
          <h2 className="section-title">
            Big problems need <strong>bold approaches</strong>
          </h2>
          <p className="section-muted">
            We tackle systemic governance challenges across domains to create
            scalable, inclusive public services.
          </p>
          <div className="feat-tabs">
            {FEATURE_TABS.map((tab, i) => (
              <button
                key={tab}
                className={`feat-tab-btn ${activeTab === i ? "active" : ""}`}
                onClick={() => setActiveTab(i)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        
        <div className="feature-cards">
          {featureCards.map((card) => (
            <div className={`feature-card ${card.className}`} key={card.num}>
              <div className="badge-num">{card.num}</div>
              <div className="badge-label">{card.label}</div>
              <p>{card.desc}</p>
              <img src={card.img} alt={card.alt} />
              <div>
                <a href="#" className="btn-card">Know More</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
