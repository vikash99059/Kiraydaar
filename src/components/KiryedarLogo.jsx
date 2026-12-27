export default function KiryedarLogo({
  variant = 'light',
  compact = false,
  showTagline = true,
  animate = true,
}) {
  const isDarkBg = variant === 'dark';
  const imgHeight = compact ? 34 : 58;

  if (isDarkBg) {
    return (
      <span
        className={`d-inline-flex flex-column align-items-start ${animate ? 'kr-logo-anim-wrap' : ''}`}
        style={{ lineHeight: 1 }}
      >
        <span
          className="d-inline-flex align-items-center"
          style={{
            background: '#FFFFFF',
            padding: compact ? '4px 10px' : '5px 12px',
            borderRadius: 10,
            lineHeight: 0,
            boxShadow: '0 2px 8px rgba(0,0,0,0.18)',
          }}
        >
          <img
            src="/images/kiraydaar-logo.png"
            alt="Kiraydaar"
            style={{
              height: imgHeight,
              width: 'auto',
              display: 'block',
              objectFit: 'contain',
            }}
          />
        </span>
      </span>
    );
  }

  return (
    <span
      className="d-inline-flex position-relative align-items-center"
      style={{
        lineHeight: 1,
        paddingRight: showTagline && !compact ? 72 : 0,
      }}
    >
      <img
        src="/images/kiraydaar-logo.png"
        alt="Kiraydaar"
        className={animate ? 'kr-logo-anim-wrap' : ''}
        style={{
          height: imgHeight,
          width: 'auto',
          display: 'block',
          objectFit: 'contain',
          mixBlendMode: 'multiply',
        }}
      />
      {showTagline && !compact && (
        <span
          className={animate ? 'kr-logo-tagline-anim' : ''}
          style={{
            position: 'absolute',
            left: 41,
            bottom: 8,
            fontSize: '0.67rem',
            fontWeight: 800,
            letterSpacing: '0.01em',
            color: '#1A1A1A',
            whiteSpace: 'nowrap',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <span
            style={{
              width: 5,
              height: 5,
              borderRadius: '50%',
              background: '#F5C542',
              display: 'inline-block',
              flexShrink: 0,
            }}
          />
          Seedha Owner Se Baat Karo
        </span>
      )}
    </span>
  );
}
