import { FaMapMarkerAlt, FaAward } from 'react-icons/fa';

const TEAM_MEMBERS = [
  {
    name: 'Sachin Kumar',
    role: 'Founder',
    initials: 'SK',
    accent: '#F5C542',
    bio: 'Driving the vision to make student room discovery simple, direct, and broker-free across Aurangabad, Bihar.',
  },
  {
    name: 'Rahul Kumar',
    role: 'Founder',
    initials: 'RK',
    accent: '#1E1F24',
    bio: 'Focused on connecting local landlords directly with students through a clean, fast, and easy-to-use platform.',
  },
  {
    name: 'Vikash Kumar',
    role: 'Founder',
    initials: 'VK',
    accent: '#1F9D4C',
    bio: 'Committed to building trust, smooth owner onboarding, and reliable local support for Aurangabad students.',
  },
];

export default function OurTeam() {
  return (
    <section className="py-5 bg-white border-top">
      <div className="container">
        <div className="text-center mx-auto mb-4" style={{ maxWidth: 620 }}>
          <span
            className="badge rounded-pill mb-2 px-3 py-1 fw-bold"
            style={{
              background: '#FFF7DC',
              color: '#7A5800',
              border: '1px solid #F2D67B',
              fontSize: '0.68rem',
              letterSpacing: '0.05em',
            }}
          >
            OUR TEAM
          </span>
          <h2 className="h3 fw-bolder mb-2">Meet the Founders Behind Kiraydaar</h2>
          <p className="text-muted small mb-0">
            Three builders from Aurangabad, Bihar working together to simplify student accommodation.
          </p>
        </div>

        <div className="row g-3 g-md-4 justify-content-center">
          {TEAM_MEMBERS.map((member) => {
            const isLightAccent = member.accent === '#F5C542';
            return (
              <div key={member.name} className="col-12 col-sm-6 col-lg-4">
                <article
                  className="bg-white rounded-4 border p-4 text-center h-100 d-flex flex-column align-items-center"
                  style={{
                    boxShadow: '0 4px 18px rgba(15, 23, 42, 0.05)',
                    borderTop: `4px solid ${member.accent}`,
                    transition: 'transform 0.18s ease, box-shadow 0.18s ease',
                  }}
                >
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center fw-bolder mb-3 shadow-sm"
                    style={{
                      width: 78,
                      height: 78,
                      background: member.accent,
                      color: isLightAccent ? '#1E1F24' : '#FFFFFF',
                      fontSize: '1.55rem',
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      border: '4px solid #FFFFFF',
                      outline: '2px solid #EEF0F3',
                    }}
                    aria-hidden="true"
                  >
                    {member.initials}
                  </div>

                  <h3 className="h6 fw-bolder mb-1">{member.name}</h3>
                  <span
                    className="badge rounded-pill d-inline-flex align-items-center gap-1 mb-3 px-3 py-1"
                    style={{
                      background: '#FFF7DC',
                      color: '#7A5800',
                      border: '1px solid #F2D67B',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                    }}
                  >
                    <FaAward size={10} /> {member.role}
                  </span>

                  <p className="text-secondary small mb-3 flex-grow-1" style={{ lineHeight: 1.6 }}>
                    {member.bio}
                  </p>

                  <div
                    className="pt-2 border-top w-100 text-muted d-inline-flex align-items-center justify-content-center gap-1"
                    style={{ fontSize: '0.72rem' }}
                  >
                    <FaMapMarkerAlt className="text-kr-gold" size={11} /> Aurangabad, Bihar
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
