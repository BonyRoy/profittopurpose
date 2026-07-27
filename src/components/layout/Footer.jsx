import { Link } from 'react-router-dom';
import { Mail01, ArrowUpRight } from '@untitledui/icons';
import { ASSETS, FOOTER, NAV_LINKS, CONTACT_INFO } from '../../data/content';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <img src={ASSETS.logo} alt="Profit To Purpose" className="footer__logo" width={56} height={56} />
          <p className="brand-split footer__title">
            <span className="profit">Profit</span> <span className="purpose">To Purpose</span>
          </p>
          <p className="footer__tagline">{FOOTER.tagline}</p>
        </div>

        <div>
          <p className="footer__heading">Explore</p>
          <ul className="footer__links">
            {NAV_LINKS.map((link) => (
              <li key={link.path}>
                <Link to={link.path}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="footer__heading">Connect</p>
          <a className="footer__email" href={`mailto:${CONTACT_INFO.email}`}>
            <Mail01 width={18} height={18} />
            <span>{CONTACT_INFO.email}</span>
            <ArrowUpRight width={16} height={16} />
          </a>
          <p className="footer__note">{CONTACT_INFO.address}</p>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>{FOOTER.rights}</p>
      </div>
    </footer>
  );
}
