export default function LegalPage({ type = 'privacy' }) {
  const isPrivacy = type === 'privacy';
  return (
    <div className="bg-kr-grey py-5 min-vh-100">
      <div className="container" style={{ maxWidth: 820 }}>
        <div className="kr-card-panel p-4 p-md-5">
          <h1 className="h3 fw-bold mb-3">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>
          {isPrivacy ? (
            <>
              <p className="small text-secondary">
                Kiraydaar respects the privacy of both students and room owners in Aurangabad, Bihar.
              </p>
              <h2 className="h6 fw-bold mt-3">Students / Room Seekers</h2>
              <p className="small text-secondary">
                Students can browse rooms, search by locality, and contact room owners without creating
                an account. If you choose to use the optional inquiry form, your name, mobile number,
                and message are shared only with the owner of that specific room listing.
              </p>
              <h2 className="h6 fw-bold mt-3">Contact Event Tracking</h2>
              <p className="small text-secondary">
                Kiraydaar logs only button-click events (room view, Call Owner click, WhatsApp click)
                to show basic interest counts to room owners. We do not access phone call audio,
                WhatsApp conversations, or confirm whether a call or message succeeded.
              </p>
              <h2 className="h6 fw-bold mt-3">Room Owners</h2>
              <p className="small text-secondary">
                Owner passwords are hashed securely using BCrypt. Owner phone and WhatsApp numbers
                provided for a listing are displayed publicly so students can reach you directly.
              </p>
            </>
          ) : (
            <>
              <p className="small text-secondary">
                Kiraydaar is a local listing discovery platform connecting students and room owners in
                Aurangabad, Bihar.
              </p>
              <h2 className="h6 fw-bold mt-3">Direct Agreements</h2>
              <p className="small text-secondary">
                All rent negotiations, security deposits, house rules, and rental agreements take place
                directly between the room owner and the tenant outside Kiraydaar.
              </p>
              <h2 className="h6 fw-bold mt-3">Verification Advice</h2>
              <p className="small text-secondary">
                Always inspect a room in person and verify ownership documents before transferring any
                advance deposit.
              </p>
              <h2 className="h6 fw-bold mt-3">Demo Data Notice</h2>
              <p className="small text-secondary">
                Initial sample listings labeled <strong>DEMO</strong> use fictional names, placeholder
                phone numbers, illustrative INR rents, and approximate coordinates for demonstration.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
