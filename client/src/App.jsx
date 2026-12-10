import React from 'react';
import {
  Routes,
  Route,
  useLocation,
  Link,
  useSearchParams,
  useParams,
} from 'react-router-dom';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Clock3,
  MapPin,
  Check,
  Phone,
  CarFront,
  Fuel,
  UserCheck,
} from 'lucide-react';
import { Navbar, Footer, PageIntro, CarCard, WhatsApp } from './components';
import { cars, tours } from './data';
import { api } from './api';

const ease = [0.22, 1, 0.36, 1];

const pageTransition = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.35, ease },
};

const heroStagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.08 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
};

const revealUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.5, ease },
};

function Shell({ children }) {
  const loc = useLocation();
  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main key={loc.pathname} {...pageTransition}>
          {children}
        </motion.main>
      </AnimatePresence>
      <Footer />
      <WhatsApp />
    </>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <motion.div
          className="hero-bg"
          initial={{ scale: 1.07, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease }}
        />
        <motion.div
          className="hero-content"
          variants={heroStagger}
          initial="hidden"
          animate="visible"
        >
          <motion.span className="eyebrow hero-location-pill" variants={heroItem}>
            <MapPin size={13} /> NAGPUR, MAHARASHTRA · SELF DRIVE &amp; WITH DRIVER
          </motion.span>
          <motion.h1 variants={heroItem}>
            Make every
            <br />
            <em>mile</em> memorable.
          </motion.h1>
          <motion.p variants={heroItem}>
            Drive Aura in <strong>Nagpur, Maharashtra</strong> — offering both{' '}
            <strong>Self Drive &amp; With Driver</strong> cars with{' '}
            <strong>rates starting from ₹100/hr</strong>.
          </motion.p>
          <motion.div className="hero-actions" variants={heroItem}>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link className="button gold" to="/booking">
                Plan your journey <ArrowUpRight size={17} />
              </Link>
            </motion.div>
            <Link className="text-link" to="/fleet">
              Explore 9 cars <ArrowRight size={16} />
            </Link>
          </motion.div>
          <motion.div className="hero-highlights" variants={heroItem}>
            <div className="highlight-pill">
              <MapPin size={16} />
              <div>
                <small>LOCATION</small>
                <strong>Nagpur, Maharashtra</strong>
              </div>
            </div>
            <div className="highlight-pill">
              <UserCheck size={16} />
              <div>
                <small>DRIVE OPTIONS</small>
                <strong>Self Drive &amp; With Driver</strong>
              </div>
            </div>
            <div className="highlight-pill highlight-accent">
              <Clock3 size={16} />
              <div>
                <small>STARTING RATE</small>
                <strong>Rates starting from ₹100/hr</strong>
              </div>
            </div>
          </motion.div>
        </motion.div>
        <motion.div
          className="hero-caption"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65, duration: 0.5 }}
        >
          NAGPUR, MAHARASHTRA · SELF DRIVE &amp; WITH DRIVER{' '}
          <span>RATES STARTING FROM ₹100/HR</span>
        </motion.div>
      </section>

      <motion.section className="booking-strip" {...revealUp}>
        <div>
          <span className="eyebrow">
            NAGPUR, MAHARASHTRA · SELF DRIVE &amp; WITH DRIVER · RATES STARTING FROM ₹100/HR
          </span>
          <h2>Ready to drive around Nagpur?</h2>
        </div>
        <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
          <Link className="button dark" to="/booking">
            Start a booking <ArrowUpRight size={17} />
          </Link>
        </motion.div>
      </motion.section>

      <section className="section">
        <motion.div className="section-head" {...revealUp}>
          <div>
            <span className="eyebrow">THE FLEET · 9 AVAILABLE CARS</span>
            <h2>
              Find your kind of <em>comfort.</em>
            </h2>
          </div>
          <Link className="text-link" to="/fleet">
            View all 9 cars <ArrowRight size={16} />
          </Link>
        </motion.div>
        <div className="car-grid">
          {cars.map((c, idx) => (
            <CarCard key={c.id} car={c} index={idx} />
          ))}
        </div>
      </section>

      <section className="experience">
        <motion.div
          className="experience-photo"
          initial={{ opacity: 0, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease }}
        />
        <motion.div className="experience-copy" {...revealUp}>
          <span className="eyebrow">DRIVE YOUR WAY</span>
          <h2>
            Self Drive or <em>With Driver</em> — your choice.
          </h2>
          <p>
            Whether you prefer taking the wheel yourself or relaxing with a
            professional driver, Drive Aura in Nagpur gives you flexible hourly
            and outstation options starting from ₹100/hr.
          </p>
          <ul>
            <li>
              <Check /> Both Self Drive &amp; With Driver options available
            </li>
            <li>
              <Check /> Fuel-efficient CNG, Petrol &amp; Diesel hatchbacks, sedans, SUVs &amp; 7-seaters
            </li>
            <li>
              <Check /> Transparent hourly rates starting from ₹100/hr
            </li>
          </ul>
          <motion.div
            style={{ display: 'inline-block' }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <Link className="button gold" to="/about">
              Discover Drive Aura <ArrowUpRight size={16} />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <section className="section">
        <motion.div className="section-head" {...revealUp}>
          <div>
            <span className="eyebrow">FROM NAGPUR, MAHARASHTRA</span>
            <h2>
              Trips worth <em>taking.</em>
            </h2>
          </div>
          <Link className="text-link" to="/tours">
            Explore tours <ArrowRight size={16} />
          </Link>
        </motion.div>
        <div className="tour-grid">
          {tours.map((t, idx) => (
            <motion.article
              className="tour-card"
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease }}
              whileHover={{ y: -6 }}
            >
              <img src={t.image} alt={t.name} loading="lazy" />
              <div>
                <span>{t.duration}</span>
                <h3>{t.name}</h3>
                <b>{t.note}</b>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <motion.section className="cta-band" {...revealUp}>
        <span className="eyebrow">NAGPUR · SELF DRIVE &amp; WITH DRIVER</span>
        <h2>
          Let's get you <em>moving.</em>
        </h2>
        <p>
          Choose from White Hyundai Aura CNG, White Brezza CNG, Blue Fronx CNG,
          Black Seltos Diesel, White Ertiga CNG, White Carens Diesel, White Creta
          Diesel, Black Mahindra Thar or Baleno Petrol — starting from ₹100/hr.
        </p>
        <motion.div
          style={{ display: 'inline-block' }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          <Link className="button gold" to="/booking">
            Enquire now <ArrowUpRight size={16} />
          </Link>
        </motion.div>
      </motion.section>
    </>
  );
}

function Fleet() {
  const [type, setType] = React.useState('All');
  const [fuel, setFuel] = React.useState('All');

  const filtered = cars.filter((c) => {
    const typeMatch =
      type === 'All' || c.type.toLowerCase().includes(type.toLowerCase());
    const fuelMatch = fuel === 'All' || c.fuel.toLowerCase() === fuel.toLowerCase();
    return typeMatch && fuelMatch;
  });

  return (
    <div className="page-wrap">
      <PageIntro
        eyebrow="OUR FLEET · NAGPUR"
        title={
          <>
            The right ride for <em>every road.</em>
          </>
        }
        copy="All 9 cars are available for both Self Drive and With Driver in Nagpur, Maharashtra — with hourly rates starting from ₹100/hr."
      />

      <motion.div className="fleet-highlights" {...revealUp}>
        <span>
          <MapPin size={14} /> Nagpur, Maharashtra
        </span>
        <span>
          <UserCheck size={14} /> Self Drive &amp; With Driver
        </span>
        <span className="gold-tag">
          <Clock3 size={14} /> Rates starting from ₹100/hr
        </span>
      </motion.div>

      <div className="filter-bar">
        <div className="filters">
          {['All', 'Hatchback', 'Sedan', 'SUV', 'MUV'].map((t) => (
            <button
              className={type === t ? 'active' : ''}
              onClick={() => setType(t)}
              key={t}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="filters fuel-filters">
          {['All', 'CNG', 'Petrol', 'Diesel'].map((f) => (
            <button
              className={fuel === f ? 'active' : ''}
              onClick={() => setFuel(f)}
              key={f}
            >
              {f === 'All' ? 'All Fuels' : f}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="car-grid">
        <AnimatePresence mode="popLayout">
          {filtered.map((c, idx) => (
            <CarCard key={c.id} car={c} index={idx} />
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="info-panel">
          <p>No cars match this combination. Try resetting one of the filters.</p>
        </div>
      )}

      <p className="disclaimer">
        *Rates starting from ₹100/hr across Nagpur, Maharashtra (Self Drive &amp;
        With Driver). Confirm vehicle availability and exact quote with Drive Aura
        Nagpur (+91 70202 55545).
      </p>
    </div>
  );
}

function CarDetail() {
  const { id } = useParams();
  const car = cars.find((c) => c.id === id);
  if (!car) return <NotFound />;

  return (
    <div className="page-wrap">
      <motion.div
        className="detail-layout"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease }}
      >
        <motion.img
          className="detail-image"
          src={car.image}
          alt={`${car.color} ${car.name}`}
          initial={{ scale: 0.97, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease }}
        />
        <div>
          <span className="eyebrow">
            DRIVE AURA NAGPUR · {car.color.toUpperCase()} {car.fuel.toUpperCase()}
          </span>
          <h1>{car.name}</h1>
          <p>
            Available in {car.color} ({car.fuel}) in Nagpur, Maharashtra for both
            Self Drive and With Driver bookings. Clean, well-maintained and ready
            for city or highway trips.
          </p>
          <div className="spec-grid">
            <span>{car.seats} seats</span>
            <span>{car.color} · {car.transmission}</span>
            <span>{car.fuel}</span>
            <span>Self Drive &amp; With Driver</span>
          </div>
          <div className="detail-highlight-box">
            <strong>Rates starting from ₹100/hr*</strong>
            <span>Nagpur, Maharashtra · Self Drive &amp; With Driver</span>
          </div>
          <p className="muted">
            Contact Drive Aura Nagpur (+91 70202 55545) to confirm availability and
            your custom quote.
          </p>
          <motion.div
            style={{ display: 'inline-block', marginTop: 10 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <Link className="button gold" to={`/booking?car=${car.id}`}>
              Book this car <ArrowUpRight />
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

function Tours() {
  return (
    <div className="page-wrap">
      <PageIntro
        eyebrow="TOUR EXPERIENCES · NAGPUR"
        title={
          <>
            Take the scenic <em>route.</em>
          </>
        }
        copy="Explore popular routes from Nagpur, Maharashtra with Self Drive or With Driver options. Share your dates and group size for a custom quote."
      />
      <div className="tour-grid large">
        {tours.map((t, idx) => (
          <motion.article
            className="tour-card"
            key={t.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.08, ease }}
            whileHover={{ y: -6 }}
          >
            <img src={t.image} alt={t.name} loading="lazy" />
            <div>
              <span>{t.duration}</span>
              <h3>{t.name}</h3>
              <b>{t.note}</b>
              <Link className="text-link" to="/booking">
                Enquire about trip <ArrowUpRight size={15} />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
      <motion.div className="info-panel" {...revealUp}>
        <h2>Have another destination in mind?</h2>
        <p>
          Share your Nagpur pickup point, destination, dates and whether you want Self
          Drive or With Driver.
        </p>
        <Link className="button gold" to="/booking">
          Plan a custom trip
        </Link>
      </motion.div>
    </div>
  );
}

function About() {
  return (
    <div className="page-wrap">
      <PageIntro
        eyebrow="ABOUT DRIVE AURA · NAGPUR"
        title={
          <>
            Travel with ease.
            <br />
            <em>Arrive with a smile.</em>
          </>
        }
        copy="Drive Aura Tours & Travels serves Nagpur, Maharashtra with flexible Self Drive and With Driver car rentals across 9 popular CNG, Petrol and Diesel vehicles."
      />
      <div className="about-grid">
        <motion.div
          className="about-photo"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease }}
        />
        <motion.div {...revealUp}>
          <span className="eyebrow">THE DRIVE AURA APPROACH</span>
          <h2>
            Simple planning. Better <em>journeys.</em>
          </h2>
          <p>
            From quick hourly city errands starting at ₹100/hr to weekend getaways
            from Nagpur, choose between driving yourself or booking with an
            experienced driver.
          </p>
          <div className="stats">
            <div>
              <b>9 Cars</b>
              <span>CNG, Petrol &amp; Diesel</span>
            </div>
            <div>
              <b>₹100/hr</b>
              <span>Rates starting from</span>
            </div>
            <div>
              <b>2 Modes</b>
              <span>Self Drive &amp; With Driver</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Booking() {
  const [params] = useSearchParams();
  const [form, setForm] = React.useState({
    name: '',
    phone: '',
    email: '',
    pickup: 'Nagpur, Maharashtra',
    drop: '',
    date: '',
    returnDate: '',
    car: params.get('car') || '',
    driveMode: 'Self Drive',
    service: 'Local rental',
    passengers: '2',
    notes: '',
  });
  const [status, setStatus] = React.useState('');

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setStatus('Sending enquiry…');
    try {
      await api.post('/bookings', form);
      setStatus('Your enquiry was submitted. Drive Aura Nagpur will contact you soon.');
    } catch {
      setStatus(
        'API is not connected. You can send this enquiry directly through WhatsApp below.'
      );
    }

    const msg = `Drive Aura Nagpur Booking Enquiry%0AName: ${form.name}%0APhone: ${form.phone}%0ADrive Mode: ${form.driveMode}%0AService: ${form.service}%0APickup: ${form.pickup}%0ADrop: ${form.drop}%0ADate: ${form.date}%0ACar: ${
      cars.find((c) => c.id === form.car)?.name || 'Please suggest'
    }%0APassengers: ${form.passengers}%0ANotes: ${form.notes}`;
    setForm((f) => ({
      ...f,
      whatsappUrl: `https://wa.me/${
        import.meta.env.VITE_WHATSAPP_NUMBER || '917020255545'
      }?text=${msg}`,
    }));
  }

  return (
    <div className="page-wrap">
      <PageIntro
        eyebrow="BOOK YOUR JOURNEY · NAGPUR"
        title={
          <>
            Your trip, your <em>way.</em>
          </>
        }
        copy="Choose Self Drive or With Driver, pick your preferred car, and request a quote. Rates start from ₹100/hr."
      />
      <motion.form className="booking-form" onSubmit={submit} {...revealUp}>
        <div className="form-heading">
          <h2>Trip details</h2>
          <span>01 — REQUEST · NAGPUR</span>
        </div>
        <div className="form-grid">
          <label>
            Full name
            <input
              required
              name="name"
              value={form.name}
              onChange={change}
              placeholder="Your name"
            />
          </label>
          <label>
            Phone number
            <input
              required
              name="phone"
              value={form.phone}
              onChange={change}
              placeholder="10-digit mobile number"
              pattern="[0-9+ ]{10,16}"
            />
          </label>
          <label>
            Email (optional)
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={change}
              placeholder="you@example.com"
            />
          </label>
          <label>
            Drive option
            <select name="driveMode" value={form.driveMode} onChange={change}>
              <option>Self Drive</option>
              <option>With Driver</option>
            </select>
          </label>
          <label>
            Service type
            <select name="service" value={form.service} onChange={change}>
              <option>Local rental</option>
              <option>Outstation</option>
              <option>Airport transfer</option>
              <option>Tour package</option>
            </select>
          </label>
          <label>
            Preferred vehicle
            <select name="car" value={form.car} onChange={change}>
              <option value="">Please suggest a vehicle</option>
              {cars.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.color} · {c.fuel})
                </option>
              ))}
            </select>
          </label>
          <label>
            Pickup location
            <input
              required
              name="pickup"
              value={form.pickup}
              onChange={change}
              placeholder="Nagpur pickup address"
            />
          </label>
          <label>
            Drop location
            <input
              required
              name="drop"
              value={form.drop}
              onChange={change}
              placeholder="Destination"
            />
          </label>
          <label>
            Pickup date
            <input
              required
              type="date"
              min={new Date().toISOString().slice(0, 10)}
              name="date"
              value={form.date}
              onChange={change}
            />
          </label>
          <label>
            Return date (optional)
            <input
              type="date"
              min={form.date || new Date().toISOString().slice(0, 10)}
              name="returnDate"
              value={form.returnDate}
              onChange={change}
            />
          </label>
          <label>
            Passengers
            <select name="passengers" value={form.passengers} onChange={change}>
              {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <label className="full">
            Additional requirements
            <textarea
              name="notes"
              value={form.notes}
              onChange={change}
              placeholder="Hours needed, luggage, stops, flight details or anything else…"
            />
          </label>
        </div>
        <motion.button
          className="button gold"
          type="submit"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          Send booking request <ArrowUpRight size={17} />
        </motion.button>
        {status && <p className="form-status">{status}</p>}
        {form.whatsappUrl && (
          <a
            className="button dark"
            href={form.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            style={{ marginLeft: 12, marginTop: 15 }}
          >
            Continue on WhatsApp <ArrowUpRight size={16} />
          </a>
        )}
        <p className="disclaimer">
          By submitting, you agree that Drive Aura Nagpur may contact you about this
          enquiry. Availability and final rates (starting from ₹100/hr) are
          confirmed by the team.
        </p>
      </motion.form>
    </div>
  );
}

function Contact() {
  return (
    <div className="page-wrap">
      <PageIntro
        eyebrow="CONTACT · NAGPUR"
        title={
          <>
            Let's talk about your <em>next trip.</em>
          </>
        }
        copy="Need a Self Drive or With Driver car in Nagpur? Reach out to Drive Aura directly on call or WhatsApp."
      />
      <div className="contact-grid">
        <motion.div className="contact-card" {...revealUp} whileHover={{ y: -5 }}>
          <Phone />
          <span className="eyebrow">CALL / WHATSAPP</span>
          <h3>+91 70202 55545</h3>
          <a href="https://wa.me/917020255545" target="_blank" rel="noreferrer">
            Start a WhatsApp chat <ArrowUpRight size={15} />
          </a>
        </motion.div>
        <motion.div
          className="contact-card"
          {...revealUp}
          transition={{ duration: 0.5, delay: 0.08, ease }}
          whileHover={{ y: -5 }}
        >
          <MapPin />
          <span className="eyebrow">SERVICE BASE</span>
          <h3>Nagpur, Maharashtra</h3>
          <p>Self Drive &amp; With Driver pickups across Nagpur and nearby destinations.</p>
        </motion.div>
        <motion.div
          className="contact-card"
          {...revealUp}
          transition={{ duration: 0.5, delay: 0.16, ease }}
          whileHover={{ y: -5 }}
        >
          <Clock3 />
          <span className="eyebrow">RATES</span>
          <h3>Starting from ₹100/hr</h3>
          <p>Flexible hourly and multi-day options across 9 CNG, Petrol &amp; Diesel cars.</p>
        </motion.div>
      </div>
      <motion.div className="map-placeholder" {...revealUp}>
        <MapPin size={30} />
        <h3>Serving Nagpur, Maharashtra &amp; journeys beyond</h3>
        <p>Call or WhatsApp +91 70202 55545 to confirm pickup location and vehicle availability.</p>
      </motion.div>
    </div>
  );
}

function FAQ() {
  const qs = [
    [
      'Are both Self Drive and With Driver options available?',
      'Yes! Every vehicle in our Nagpur fleet is available for both Self Drive and With Driver bookings. You can choose your preferred option in the booking form.',
    ],
    [
      'What are the starting rates?',
      'Rates start from ₹100/hr depending on the car model, Self Drive vs With Driver option, duration, and route.',
    ],
    [
      'Which cars are currently available?',
      'Our fleet includes White Hyundai Aura CNG, White Brezza CNG, Blue Fronx CNG, Black Seltos Diesel, White Ertiga CNG, White Carens Diesel, White Creta Diesel, Black Mahindra Thar, and Baleno Petrol.',
    ],
    [
      'Where do you operate?',
      'We are based in Nagpur, Maharashtra, serving local Nagpur rides, airport transfers, and outstation journeys across Maharashtra and central India.',
    ],
    [
      'How do I book a vehicle?',
      'Submit the booking enquiry form or message us on WhatsApp at +91 70202 55545. Your booking is confirmed once the team verifies availability and documents.',
    ],
  ];
  const [open, setOpen] = React.useState(0);

  return (
    <div className="page-wrap">
      <PageIntro
        eyebrow="HELP CENTRE"
        title={
          <>
            A few things you may <em>wonder.</em>
          </>
        }
        copy="Quick answers about Self Drive, With Driver bookings, hourly rates and our Nagpur fleet."
      />
      <div className="faq-list">
        {qs.map(([q, a], i) => (
          <div className="faq-item" key={q}>
            <button onClick={() => setOpen(open === i ? -1 : i)}>
              {q}
              <span>{open === i ? '−' : '+'}</span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.p
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease }}
                  style={{ overflow: 'hidden' }}
                >
                  {a}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}

function Auth({ register = false }) {
  const [form, setForm] = React.useState({ name: '', email: '', password: '' });
  const [message, setMessage] = React.useState('');

  async function go(e) {
    e.preventDefault();
    try {
      const { data } = await api.post(
        `/auth/${register ? 'register' : 'login'}`,
        form
      );
      localStorage.setItem('da_token', data.token);
      localStorage.setItem('da_user', JSON.stringify(data.user));
      location.href = data.user.role === 'admin' ? '/admin' : '/my-bookings';
    } catch (err) {
      setMessage(
        err.response?.data?.message ||
          'Unable to connect. Start the backend and try again.'
      );
    }
  }

  return (
    <div className="page-wrap narrow">
      <PageIntro
        eyebrow="CUSTOMER ACCOUNT"
        title={
          register ? (
            <>
              Create your <em>account.</em>
            </>
          ) : (
            <>
              Welcome <em>back.</em>
            </>
          )
        }
        copy="Sign in to view your booking requests."
      />
      <form className="booking-form" onSubmit={go}>
        {register && (
          <label>
            Name
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>
        )}
        <label>
          Email
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </label>
        <label>
          Password
          <input
            required
            type="password"
            minLength="6"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </label>
        <button className="button gold">
          {register ? 'Create account' : 'Sign in'}
        </button>
        {message && <p className="form-status">{message}</p>}
        <p className="muted">
          {register ? 'Already registered? ' : 'New to Drive Aura? '}
          <Link to={register ? '/login' : '/register'}>
            {register ? 'Sign in' : 'Create an account'}
          </Link>
        </p>
      </form>
    </div>
  );
}

function MyBookings() {
  const [items, setItems] = React.useState([]);
  const [msg, setMsg] = React.useState('');
  React.useEffect(() => {
    api
      .get('/bookings/mine')
      .then((r) => setItems(r.data))
      .catch(() => setMsg('Please sign in to view your bookings.'));
  }, []);

  return (
    <div className="page-wrap">
      <PageIntro
        eyebrow="YOUR ACCOUNT"
        title={
          <>
            Your journey <em>requests.</em>
          </>
        }
        copy="Review your submitted booking enquiries and their latest status."
      />
      {items.length ? (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Route</th>
                <th>Date</th>
                <th>Service</th>
                <th>Drive Mode</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {items.map((b) => (
                <tr key={b._id}>
                  <td>
                    {b.pickup} → {b.drop}
                  </td>
                  <td>{b.date?.slice(0, 10)}</td>
                  <td>{b.service}</td>
                  <td>{b.driveMode || '—'}</td>
                  <td>{b.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="info-panel">
          {msg || 'No booking requests yet.'}{' '}
          <Link to="/booking">
            Make an enquiry <ArrowRight size={15} />
          </Link>
        </div>
      )}
    </div>
  );
}

function Admin() {
  const [items, setItems] = React.useState([]);
  const [msg, setMsg] = React.useState('Loading…');
  React.useEffect(() => {
    api
      .get('/bookings')
      .then((r) => {
        setItems(r.data);
        setMsg('');
      })
      .catch(() =>
        setMsg('Admin access required. Sign in with an admin account.')
      );
  }, []);

  async function update(id, status) {
    try {
      await api.patch(`/bookings/${id}`, { status });
      setItems(items.map((b) => (b._id === id ? { ...b, status } : b)));
    } catch {
      setMsg('Could not update booking.');
    }
  }

  return (
    <div className="page-wrap">
      <PageIntro
        eyebrow="ADMIN CONSOLE"
        title={
          <>
            Booking <em>overview.</em>
          </>
        }
        copy="Review customer requests and update their status."
      />
      {msg && <p className="form-status">{msg}</p>}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Route</th>
              <th>Travel date</th>
              <th>Phone</th>
              <th>Drive Mode</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {items.map((b) => (
              <tr key={b._id}>
                <td>{b.name}</td>
                <td>
                  {b.pickup} → {b.drop}
                </td>
                <td>{b.date?.slice(0, 10)}</td>
                <td>{b.phone}</td>
                <td>{b.driveMode || b.service || '—'}</td>
                <td>
                  <select
                    value={b.status}
                    onChange={(e) => update(b._id, e.target.value)}
                  >
                    <option>Pending</option>
                    <option>Contacted</option>
                    <option>Confirmed</option>
                    <option>Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div className="page-wrap">
      <PageIntro
        eyebrow="404"
        title={
          <>
            Road not <em>found.</em>
          </>
        }
        copy="This page may have moved. Let's get you back on track."
      />
      <Link className="button gold" to="/">
        Back home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Shell>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/fleet" element={<Fleet />} />
          <Route path="/car/:id" element={<CarDetail />} />
          <Route path="/tours" element={<Tours />} />
          <Route path="/about" element={<About />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/register" element={<Auth register />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Shell>
    </MotionConfig>
  );
}
