import { NavLink, Outlet } from 'react-router-dom';
import '../styles/farming.css';

const links = [
  ['', 'Overview', true],
  ['products', 'Products'],
  ['how-we-work', 'Our approach'],
  ['partner-network', 'Partner network'],
  ['retail', 'Retail & wholesale'],
  ['so-fresh', 'SO FRESH'],
  ['quality', 'Traceability & quality'],
  ['contact', 'Contact'],
];

export default function FarmingLayout() {
  return (
    <div className="farming">
      <nav className="farm-subnav" aria-label="SO Farming">
        <div className="container">
          <strong>SO FARMING</strong>
          {links.map(([to, label, end]) => (
            <NavLink key={to} to={`/ventures/so-farming/${to}`} end={end}>{label}</NavLink>
          ))}
        </div>
      </nav>
      <Outlet />
    </div>
  );
}
