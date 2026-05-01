import { useState } from "react";
import { newsData, FILTER_TABS } from "../data/mockData";
import "./LatestNews.css";

export default function LatestNews() {
  const [activeFilter, setActiveFilter] = useState("What's New");
  const [search, setSearch] = useState("");

  const filteredNews = newsData.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      activeFilter === "What's New" || item.category === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <section className="latest">
      <div className="latest-inner">
        {/* Header row: title + search */}
        <div className="latest-header">
          <h2 className="section-title">
            Latest at <strong>eGov</strong>
          </h2>
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              className="search-input"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="filter-tabs">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              className={`filter-tab ${activeFilter === tab ? "active" : ""}`}
              onClick={() => setActiveFilter(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* News Cards Grid */}
        <div className="news-grid">
          {filteredNews.length === 0 ? (
            <div className="no-results">
              No articles found. Try a different search or category.
            </div>
          ) : (
            filteredNews.map((item) => (
              <div className="news-card" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div className="news-card-body">
                  <span className="news-tag">{item.tag}</span>
                  <h5>{item.title}</h5>
                  <h5>₹ {item.price}</h5>
                  <div className="news-meta">
                    {item.location && <><span>📍</span> {item.location} · </>}
                    {item.author && <><span>👤</span> {item.author} · </>}
                    <span>📅</span> {item.date}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="latest-cta">
          <a href="#" className="btn-outline">See All</a>
        </div>
      </div>
    </section>
  );
}
