import { Link } from 'react-router-dom';
import { ventures } from '../ventures/ventureData.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cols">
          <div>
            <h4>SO.</h4>
            <ul>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/ecosystem">Ecosystem</Link></li>
              <li><Link to="/contact">Partnerships</Link></li>
              <li><Link to="/contact">Careers</Link></li>
            </ul>
          </div>
          <div>
            <h4>Ventures</h4>
            <ul>{ventures.map((v) => <li key={v.slug}><Link to={`/ventures/${v.slug}`}>{v.name}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              <li><Link to="/solutions">Solutions</Link></li>
              <li><Link to="/applications">Applications</Link></li>
            </ul>
          </div>
          <div>
            <h4>Support</h4>
            <ul>
              <li><Link to="/support">Support &amp; FAQs</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/legal/privacy">Privacy</Link></li>
              <li><Link to="/legal/terms">Terms</Link></li>
              <li><Link to="/legal/accessibility">Accessibility</Link></li>
            </ul>
          </div>
        </div>
        <p className="legal">© {new Date().getFullYear()} SO. Stay Original™. All rights reserved. THINK. CREATE. SOLVE.</p>
      </div>
    </footer>
  );
}
