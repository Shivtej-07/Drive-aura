import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Phone, MapPin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export function Navbar() {
  const [open, setOpen] = React.useState(false);
  const links = [
    ['Home', '/'],
    ['Our Fleet', '/fleet'],
    ['Tours', '/tours'],
    ['About', '/about'],
    ['Contact', '/contact'],
  ];

  return (
    <motion.header
      className="nav"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to="/" className="brand" aria-label="Drive Aura Tours & Travels Home">
        <motion.img
          src="/logo-brand.png"
          alt="Drive Aura Tours & Travels"
          className="brand-logo"
          whileHover={{ scale: 1.03 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        />
      </Link>
      <button
        className="mobile-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? 'nav-links show' : 'nav-links'}>
        {links.map(([n, p]) => (
          <NavLink key={p} to={p} onClick={() => setOpen(false)}>
            {n}
          </NavLink>
        ))}
        <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
          <Link className="nav-cta" to="/booking" onClick={() => setOpen(false)}>
            Book a ride <ArrowUpRight size={16} />
          </Link>
        </motion.div>
      </nav>
    </motion.header>
  );
}

export function Footer() {
  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
    >
      <div>
        <Link to="/" className="brand" aria-label="Drive Aura Tours & Travels">
          <img
            src="/logo-brand.png"
            alt="Drive Aura Tours & Travels"
            className="brand-logo footer-logo"
          />
        </Link>
        <p>
          Self Drive &amp; With Driver car rentals in Nagpur, Maharashtra. Rates starting
          from ₹100/hr.
        </p>
      </div>
      <div>
        <h4>Explore</h4>
        <Link to="/fleet">Our fleet</Link>
        <Link to="/tours">Tour packages</Link>
        <Link to="/faq">Help &amp; FAQ</Link>
        <Link to="/booking">Book a ride</Link>
      </div>
      <div>
        <h4>Get in touch</h4>
        <a href="tel:+917020255545">
          <Phone size={15} /> +91 70202 55545
        </a>
        <a href="mailto:hello@driveaura.example">
          <Mail size={15} /> Email us
        </a>
        <span>
          <MapPin size={15} /> Nagpur, Maharashtra
        </span>
      </div>
      <div className="copyright">
        © {new Date().getFullYear()} Drive Aura Tours &amp; Travels · Nagpur, Maharashtra.
      </div>
    </motion.footer>
  );
}

export function PageIntro({ eyebrow, title, copy }) {
  return (
    <motion.div
      className="page-intro"
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{copy}</p>
    </motion.div>
  );
}

export function CarCard({ car, index = 0 }) {
  return (
    <motion.article
      layout
      className="car-card"
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -7 }}
    >
      <Link to={`/car/${car.id}`} className="car-card-link">
        <div className="car-image">
          <img src={car.image} alt={`${car.color} ${car.name}`} loading="lazy" />
          <span className="car-color-badge">
            <i
              className="car-color-dot"
              style={{ backgroundColor: car.colorHex }}
            />
            {car.color}
          </span>
          <em className="car-fuel-pill">{car.fuel}</em>
        </div>
        <div className="car-info">
          <div>
            <h3>{car.name}</h3>
            <p>
              {car.type} · {car.seats} seats · {car.transmission}
            </p>
          </div>
          <strong>
            ₹{car.price.toLocaleString('en-IN')}
            <small>/hr*</small>
          </strong>
        </div>
      </Link>
      <div className="car-bottom">
        <span>Self Drive · With Driver</span>
        <Link to={`/booking?car=${car.id}`}>
          View &amp; book <ArrowUpRight size={15} />
        </Link>
      </div>
    </motion.article>
  );
}

export function WhatsApp() {
  const number = import.meta.env.VITE_WHATSAPP_NUMBER || '917020255545';
  return (
    <motion.a
      className="whatsapp"
      href={`https://wa.me/${number}?text=${encodeURIComponent(
        'Hello Drive Aura, I would like to enquire about a car booking in Nagpur.'
      )}`}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.4, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.05, y: -3 }}
      whileTap={{ scale: 0.96 }}
    >
      Chat on WhatsApp
    </motion.a>
  );
}
