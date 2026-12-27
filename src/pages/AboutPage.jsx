import { Link } from 'react-router-dom';
import {
  FaGraduationCap,
  FaHandshake,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaCheckCircle,
  FaLaptopCode,
  FaPhoneAlt,
  FaArrowRight,
  FaUserShield,
} from 'react-icons/fa';
import OurTeam from '../components/OurTeam';

const COMMITMENTS = [
  {
    icon: FaGraduationCap,
    title: 'Zero Login for Students',
    desc: 'Students browse rooms, inspect photos, and contact owners instantly — no sign-up popups or barriers.',
    accent: '#F5C542',
    bg: '#FFF7DC',
    color: '#B8860B',
  },
  {
    icon: FaPhoneAlt,
    title: 'Direct Owner Contact',
    desc: 'Every listing connects directly to its own room owner via Call or WhatsApp — never a middleman number.',
    accent: '#25D366',
    bg: '#E8F7EE',
    color: '#1F9D4C',
  },
  {
    icon: FaUserShield,
    title: 'Verified Owner Onboarding',
    desc: 'Room owners register and go through Super Admin approval before getting full dashboard access.',
    accent: '#2563EB',
    bg: '#EBF2FF',
    color: '#2563EB',
  },
  {
    icon: FaMapMarkerAlt,
    title: 'Built for Aurangabad',
    desc: 'Focused purely on local student areas — Gandhi Maidan, Ram Nagar, Anugrah Nagar, Daudnagar, and more.',
    accent: '#1E1F24',
    bg: '#F1F2F4',
    color: '#292929',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-kr-grey">
      {/* 1. HERO BANNER */}
      <section className="position-relative overflow-hidden" style={{ minHeight: 310 }}>
        <img
          src="/images/cat-pg.jpg"
          alt="Kiraydaar student rooms in Aurangabad, Bihar"
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{ objectFit: 'cover' }}
        />
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{
            background:
              'linear-gradient(105deg, rgba(22,23,28,0.92) 0%, rgba(22,23,28,0.78) 55%, rgba(22,23,28,0.48) 100%)',
          }}
        />
        <div className="container position-relative py-5" style={{ zIndex: 2 }}>
          <div style={{ maxWidth: 650 }} className="py-2 py-md-4">
            <span
              className="badge rounded-pill mb-3 px-3 py-2 fw-bold d-inline-flex align-items-center gap-1"
              style={{ background: '#F5C542', color: '#1E1F24', fontSize: '0.7rem', letterSpacing: '0.04em' }}
            >
              <FaMapMarkerAlt size={10} /> ABOUT KIRYEDAR · AURANGABAD, BIHAR
            </span>
            <h1 className="display-6 fw-bolder text-white mb-2 lh-sm">
              Apna Room Dhoondho, <span className="text-kr-yellow">Seedha Owner</span> Se Baat Karo.
            </h1>
            <p className="mb-4" style={{ color: '#D1D5DB', fontSize: '0.96rem', lineHeight: 1.65 }}>
              A simple, trustworthy student room rental platform built specifically for students
              and room owners across Aurangabad, Bihar — free from brokers and complicated steps.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <Link to="/find-rooms" className="btn-kr-yellow">
                Find Rooms <FaArrowRight size={12} />
              </Link>
              <Link
                to="/owner/register"
                className="btn-kr-outline"
                style={{ background: 'rgba(255,255,255,0.1)', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.35)' }}
              >
                List Your Room
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT OUR SOFTWARE */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-12 col-lg-6">
              <span
                className="badge rounded-pill mb-2 px-3 py-1 fw-bold d-inline-flex align-items-center gap-1"
                style={{
                  background: '#FFF7DC',
                  color: '#7A5800',
                  border: '1px solid #F2D67B',
                  fontSize: '0.68rem',
                  letterSpacing: '0.05em',
                }}
              >
                <FaLaptopCode size={11} /> ABOUT OUR SOFTWARE
              </span>
              <h2 className="h3 fw-bolder mb-3">
                Simple Software Designed for Real Local Rentals
              </h2>
              <p className="text-secondary small mb-3" style={{ lineHeight: 1.72, fontSize: '0.9rem' }}>
                Unlike bulky property buying-and-selling portals, <strong>Kiraydaar</strong> is a
                lightweight, mobile-first discovery platform engineered solely for affordable
                student rooms, double sharing beds, PG/hostels, and local family rentals in
                Aurangabad, Bihar.
              </p>
              <p className="text-secondary small mb-4" style={{ lineHeight: 1.72, fontSize: '0.9rem' }}>
                Our platform pairs a zero-login student experience with a clean Owner Dashboard and
                an Owner-only Super Admin approval console — ensuring students get quick answers
                while owners stay in full control of their listings and availability.
              </p>

              <div className="row g-2">
                {[
                  'Fast search by locality, budget & room type',
                  'Grid & compact table room views',
                  'Direct Call, WhatsApp & Inquiry buttons',
                  'Super Admin owner approval workflow',
                ].map((pt) => (
                  <div key={pt} className="col-12 col-sm-6">
                    <div className="d-flex align-items-center gap-2 small fw-semibold text-dark">
                      <FaCheckCircle className="text-success flex-shrink-0" size={14} />
                      <span>{pt}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div className="position-relative">
                <div
                  className="rounded-4 overflow-hidden shadow-md border"
                  style={{ borderWidth: 4, borderColor: '#FFFFFF' }}
                >
                  <img
                    src="/images/hero-study-room.jpg"
                    alt="Clean study room on Kiraydaar platform"
                    className="w-100"
                    style={{ height: 320, objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div
                  className="bg-white rounded-3 shadow-sm border p-3 d-flex align-items-center gap-3 position-absolute bottom-0 start-0 m-3"
                  style={{ maxWidth: 260 }}
                >
                  <span
                    className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ width: 42, height: 42, background: '#FFF7DC', color: '#B8860B' }}
                  >
                    <FaHandshake size={18} />
                  </span>
                  <div className="lh-sm">
                    <div className="fw-bolder small">100% Direct Connect</div>
                    <div className="text-muted" style={{ fontSize: '0.7rem' }}>
                      No broker fees · No forced student signup
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR COMMITMENTS */}
      <section className="py-5 bg-kr-grey border-top">
        <div className="container">
          <div className="text-center mx-auto mb-4" style={{ maxWidth: 620 }}>
            <span
              className="badge rounded-pill mb-2 px-3 py-1 fw-bold d-inline-flex align-items-center gap-1"
              style={{
                background: '#1E1F24',
                color: '#F5C542',
                fontSize: '0.68rem',
                letterSpacing: '0.05em',
              }}
            >
              <FaShieldAlt size={10} /> OUR COMMITMENTS
            </span>
            <h2 className="h3 fw-bolder mb-2">What We Stand For</h2>
            <p className="text-muted small mb-0">
              Clear principles that keep Kiraydaar honest, affordable, and genuinely useful for every student and owner.
            </p>
          </div>

          <div className="row g-3">
            {COMMITMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="col-12 col-sm-6 col-lg-3">
                  <div
                    className="bg-white rounded-4 border p-4 h-100"
                    style={{
                      boxShadow: '0 3px 12px rgba(15, 23, 42, 0.04)',
                      borderTop: `4px solid ${item.accent}`,
                    }}
                  >
                    <div
                      className="rounded-3 d-flex align-items-center justify-content-center mb-3"
                      style={{ width: 44, height: 44, background: item.bg, color: item.color }}
                    >
                      <Icon size={19} />
                    </div>
                    <h3 className="h6 fw-bold mb-2">{item.title}</h3>
                    <p className="small text-secondary mb-0" style={{ lineHeight: 1.6 }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. OUR TEAM COMPONENT (Sachin Kumar, Rahul Kumar, Vikash Kumar — Founder) */}
      <OurTeam />
    </div>
  );
}
