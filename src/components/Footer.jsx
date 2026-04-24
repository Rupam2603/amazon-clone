import { Link } from 'react-router-dom';
import './Footer.css';

const footerLinks = [
  { title: 'Get to Know Us', links: ['About Us', 'Careers', 'Press Releases', 'Amazon Science'] },
  { title: 'Connect with Us', links: ['Facebook', 'Twitter', 'Instagram'] },
  { title: 'Make Money with Us', links: ['Sell on Amazon', 'Sell under Amazon Accelerator', 'Protect and Build Your Brand', 'Amazon Global Selling'] },
  { title: 'Let Us Help You', links: ['COVID-19 and Amazon', 'Your Account', 'Returns Centre', 'Recalls and Product Safety Alerts', '100% Purchase Protection', 'Amazon App Download', 'Help'] }
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-back" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        Back to top
      </div>
      <div className="footer-links">
        <div className="footer-links-inner">
          {footerLinks.map(section => (
            <div key={section.title} className="footer-col">
              <h4>{section.title}</h4>
              {section.links.map(link => <a key={link} href="#">{link}</a>)}
            </div>
          ))}
        </div>
      </div>
      <div className="footer-bottom-nav">
        <Link to="/" className="footer-logo"><img src="/images/amazon-logo.svg" alt="Amazon.in" className="footer-logo-img" /></Link>
        <div className="footer-selectors">
          <button className="footer-btn">🌐 English</button>
          <button className="footer-btn">🇮🇳 India</button>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-legal">
          <a href="#">Conditions of Use & Sale</a>
          <a href="#">Privacy Notice</a>
          <a href="#">Interest-Based Ads</a>
          <span>© 1996-2026, Amazon.com, Inc. or its affiliates</span>
          <a href="#">Conditions of Use & Sale</a>
          <a href="#">Privacy Notice</a>
        </div>
      </div>
    </footer>
  );
}
