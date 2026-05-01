import "./StatsBanner.css";

const stats = [
  { num: "1.1B+", label: "Public services delivered" },
  { num: "50+",   label: "Technology, government & NGO partners" },
];

export default function StatsBanner() {
  return (
    <section className="stats-banner">
      <div className="stats-inner">
        <div>
          <div className="stat-main-num">1,000,000,100+</div>
          <div className="stat-main-label">
            Citizens availing public services through eGov's Digital Public Goods (DPG)
          </div>
        </div>

        <div className="stat-pills">
          {stats.map((s) => (
            <div className="stat-pill" key={s.num}>
              <div className="num">{s.num}</div>
              <div className="lbl">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
