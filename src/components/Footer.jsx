import "./Footer.css";

const usefulLinks = ["Home", "Our People", "Our Impact", "Financials", "DIGIT Sandbox", "Contact Us"];
const socialIcons = [
  { icon: "f", label: "Facebook" },
  { icon: "𝕏", label: "Twitter / X" },
  { icon: "in", label: "LinkedIn" },
  { icon: "▶", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        {/* Column 1: Brand + Social */}
        <div>
          <div className="footer-brand-text">
             <img style={{ width: "100px" ,height: "auto"}} src="https://egov-website-content.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/08/25123706/eGov-Foundation.png" alt=""></img>
          </div>
          <p className="footer-tagline">
            Catalyzing digital transformation in public service delivery at
            speed &amp; scale.
          </p>
          <div className="social-icons">
            {socialIcons.map((s) => (
              <a href="#" key={s.label} aria-label={s.label}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Useful Links */}
        <div>
          <div className="footer-heading">Useful Links</div>
          <ul className="footer-links">
            {usefulLinks.map((link) => (
              <li key={link}>
                <a href="#">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Newsletter Subscribe */}
        <div>
          <div className="footer-heading">Subscribe Now</div>
          <p className="footer-sub-desc">
            Receive regular updates of our monthly newsletter DOT in your inbox.
          </p>
          <div className="footer-subscribe">
            <input type="email" placeholder="Your email address" />
            <button aria-label="Subscribe">→</button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <span>© 2026, eGov. All Rights Reserved.</span>
        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms and Conditions</a>
        </div>
      </div>
    </footer>
  );
}
